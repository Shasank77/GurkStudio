import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { contact, telHref } from '../data/site';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const isLite = () => root.classList.contains('lite');
const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));

/* ---------- Which 3D shape to show ---------- */
let current = -1;
function setFormation(i: number) {
  if (i === current) return;
  current = i;
  (window as any).__gurkFormation = i;
  window.dispatchEvent(new CustomEvent('gurk:formation', { detail: i }));
}
// On phones the blocks sit behind the text, so they fade back outside the
// hero and contact sections.
function setSceneOpacity(o: number, el: HTMLElement) {
  const narrow = window.innerWidth < 900;
  const open = el.classList.contains('hero') || el.id === 'contact';
  root.style.setProperty('--scene-o', String(narrow && !open ? o * 0.45 : o));
}
setFormation(0);
$$('[data-formation]').forEach((el) => {
  ScrollTrigger.create({
    trigger: el,
    start: 'top 55%',
    end: 'bottom 45%',
    onToggle: (self) => {
      if (!self.isActive) return;
      setFormation(Number(el.dataset.formation));
      setSceneOpacity(Number(el.dataset.scene ?? 1), el);
    },
  });
});

/* ---------- Active link in the floating menu ---------- */
{
  const links = $$<HTMLAnchorElement>('.dock a[href^="#"]:not(.mark):not(.cta)');
  links.forEach((a) => {
    const sec = document.querySelector(a.getAttribute('href')!);
    if (!sec) return;
    ScrollTrigger.create({
      trigger: sec, start: 'top 50%', end: 'bottom 50%',
      onToggle: (s) => a.classList.toggle('on', s.isActive),
    });
  });
}

/* ---------- Forms: both post to the Worker at /api/contact ---------- */
function showDone(el: HTMLElement, heading: string, text: string) {
  el.replaceChildren();
  const b = document.createElement('b');
  b.textContent = heading;
  const p = document.createElement('span');
  p.textContent = text;
  el.append(b, p);
  el.className = 'form-done';
}
// If sending fails, people still need a way to reach me. What they typed stays in the form.
function showFailed(el: HTMLElement, busy: boolean) {
  el.className = 'form-note form-error';
  el.replaceChildren(busy ? "That's a few messages in a row. Please wait a minute, or " : "Sorry, that didn't send. Please try again, or ");
  const link = (href: string, text: string) => {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    return a;
  };
  if (contact.phone) el.append(link(telHref, `call ${contact.phone}`));
  if (contact.phone && contact.email) el.append(' or ');
  if (contact.email) el.append(link(`mailto:${contact.email}`, 'email me'));
  el.append('.');
}
const validEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v);

function wireForm(
  formId: string,
  statusId: string,
  // Returns what to send and the thank-you text, or a message about what's missing.
  prepare: (v: Record<string, string>) => { problem: string; field: string } | { body: Record<string, string>; heading: string; thanks: string },
) {
  const form = document.getElementById(formId) as HTMLFormElement | null;
  const status = document.getElementById(statusId);
  if (!form || !status) return;
  const clear = (el: Element) => { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); };
  form.addEventListener('input', (e) => clear(e.target as Element));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    form.querySelectorAll('[aria-invalid]').forEach(clear);
    const values: Record<string, string> = {};
    new FormData(form).forEach((v, k) => { values[k] = String(v).trim(); });
    const ready = prepare(values);
    if ('problem' in ready) {
      status.textContent = ready.problem;
      status.className = 'form-note form-error';
      const field = form.querySelector<HTMLElement>(`[name="${ready.field}"]`);
      field?.setAttribute('aria-invalid', 'true');
      field?.setAttribute('aria-describedby', statusId);
      field?.focus();
      return;
    }
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (button) button.disabled = true;
    status.textContent = 'Sending...';
    status.className = 'form-note';
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(ready.body),
      });
      if (res.ok) {
        showDone(status, ready.heading, ready.thanks);
        form.reset();
      } else showFailed(status, res.status === 429);
    } catch {
      showFailed(status, false);
    } finally {
      if (button) button.disabled = false;
    }
  });
}

wireForm('contact-form', 'form-status', (v) => {
  if (!v.name) return { problem: 'Please add your name.', field: 'name' };
  if (!validEmail(v.email)) return { problem: 'Please add a valid email.', field: 'email' };
  if (v.reach !== 'Email' && !v.phone) return { problem: 'Please add your phone number so I can call or text you.', field: 'phone' };
  const how = v.reach === 'Call' ? `call you on ${v.phone}` : v.reach === 'Text' ? `text you on ${v.phone}` : `reply to ${v.email}`;
  return { body: v, heading: 'Message sent', thanks: `Thanks, ${v.name}. I'll ${how} within 1 business day.` };
});

wireForm('check-form', 'check-status', (v) => {
  if (!v.name) return { problem: 'Please add your name.', field: 'name' };
  if (!validEmail(v.email)) return { problem: 'Please add a valid email.', field: 'email' };
  if (!v.site_url) return { problem: 'Please add your website, Facebook page or business name.', field: 'site_url' };
  return {
    body: { name: v.name, email: v.email, website: v.website, need: 'Free website check', message: `Please check: ${v.site_url}` },
    heading: 'Free check requested',
    thanks: `Thanks, ${v.name}. I'll email 3 quick suggestions to ${v.email} within 1 business day.`,
  };
});

/* ---------- Hide the floating menu while someone fills in a form on a phone ---------- */
// The menu waits a moment before coming back, so it can't slide under a finger that is pressing Send.
let menuTimer: number | undefined;
document.querySelectorAll('form').forEach((f) => {
  f.addEventListener('focusin', (e) => {
    if (!(e.target as Element).matches('input, select, textarea')) return;
    clearTimeout(menuTimer);
    root.classList.add('typing');
  });
  f.addEventListener('focusout', () => {
    clearTimeout(menuTimer);
    menuTimer = window.setTimeout(() => root.classList.remove('typing'), 600);
  });
});

/* ---------- Lite mode switch ---------- */
function syncLiteButtons() {
  $$('[data-lite-toggle]').forEach((b) => {
    const on = !isLite();
    b.setAttribute('aria-checked', String(on));
    b.setAttribute('title', on ? 'Turn animations off' : 'Turn animations on');
    const label = b.querySelector('[data-lite-label]');
    if (label) label.textContent = on ? 'on' : 'off';
  });
}
syncLiteButtons();
$$('[data-lite-toggle]').forEach((b) =>
  b.addEventListener('click', () => {
    const next = !isLite();
    try { localStorage.setItem('gurk-lite', next ? '1' : '0'); } catch {}
    if (!next) { try { location.reload(); return; } catch {} }
    root.classList.toggle('lite', next);
    window.dispatchEvent(new Event('gurk:lite'));
    if (next) {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      gsap.killTweensOf('*');
      gsap.set('[data-reveal],[data-intro],.hero h1 .ln > span,.hero .s-art g,.svc,.work,.wd > span,.big .ch,.photo,.work .art svg', { clearProps: 'all' });
    }
    syncLiteButtons();
  }),
);


/* ---------- Motion (skipped in lite mode) ---------- */
if (!isLite()) {
  // Hero entrance
  const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
  intro
    .from('.hero h1 .ln > span', { yPercent: 115, duration: 1.2, stagger: 0.12 }, 0.15)
    .from('[data-intro]', { y: 24, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.45)
    .from('.hero .s-art .a1, .hero .s-art .a2, .hero .s-art .a3', { y: 40, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power4.out' }, 0.3);

  // Section headings rise word by word
  $$('h2.display').forEach((h) => {
    h.removeAttribute('data-reveal');
    h.innerHTML = h.textContent!.trim().split(/\s+/).map((w) => `<span class="wd"><span>${w}</span></span>`).join(' ');
    gsap.from(h.querySelectorAll('.wd > span'), {
      yPercent: 110, rotate: 4, duration: 1, stagger: 0.06, ease: 'power4.out',
      scrollTrigger: { trigger: h, start: 'top 85%', once: true },
    });
  });

  // Pictures and project cards lift in as they arrive. Text is always there to read.
  $$('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 40, opacity: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // Service cards stack and tilt as the next one slides over (wide screens)
  ScrollTrigger.matchMedia({
    '(min-width: 900px)': () => {
      const cards = $$('.svc');
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.to(card, {
          scale: 0.92, rotate: i % 2 ? 1.6 : -1.6, ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 30%', scrub: true },
        });
      });
    },
  });

  // Cards lean towards the pointer
  if (matchMedia('(hover: hover)').matches) {
    $$('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(0)`;
      });
      el.addEventListener('pointerleave', () => (el.style.transform = ''));
    });

    // Buttons that lean towards the pointer
    $$('[data-magnetic]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 });
      });
      el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'power4.out' }));
    });
  }

  // Project drawings float at their own pace
  $$('.work .art svg, .photo').forEach((el) => {
    gsap.fromTo(el, { y: 30 }, {
      y: -30, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
  gsap.fromTo('.photo', { rotate: -9 }, {
    rotate: 3, ease: 'none',
    scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: true },
  });

  // Big footer words: each letter springs up
  {
    const big = document.querySelector<HTMLElement>('.big');
    if (big) {
      big.querySelectorAll('br').forEach((br) => br.replaceWith('\n'));
      const walk = (node: Node) => {
        node.childNodes.forEach((c) => {
          if (c.nodeType === 3) {
            const frag = document.createDocumentFragment();
            [...(c.textContent ?? '')].forEach((ch) => {
              if (ch === '\n') { frag.append(document.createElement('br')); return; }
              const sp = document.createElement('span');
              sp.className = 'ch';
              sp.textContent = ch === ' ' ? '\u00a0' : ch;
              frag.append(sp);
            });
            c.replaceWith(frag);
          } else walk(c);
        });
      };
      walk(big);
      gsap.from(big.querySelectorAll('.ch'), {
        yPercent: 120, rotate: () => gsap.utils.random(-25, 25), opacity: 0, stagger: 0.04, duration: 1, ease: 'power4.out',
        scrollTrigger: { trigger: big, start: 'top 85%', once: true },
      });
    }
  }
}
