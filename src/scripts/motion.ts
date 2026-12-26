import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const isLite = () => root.classList.contains('lite');
const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));

/* ---------- Grafton clock ---------- */
{
  const el = document.getElementById('clock');
  const fmt = new Intl.DateTimeFormat('en-AU', { timeZone: 'Australia/Sydney', hour: 'numeric', minute: '2-digit' });
  const tick = () => { if (el) el.textContent = fmt.format(new Date()); };
  tick();
  setInterval(tick, 20000);
}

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

/* ---------- Form confirmation ---------- */
function showDone(el: HTMLElement, heading: string, text: string) {
  el.replaceChildren();
  const b = document.createElement('b');
  b.textContent = heading;
  const p = document.createElement('span');
  p.textContent = text;
  el.append(b, p);
  el.className = 'form-done';
}

/* ---------- Contact form: posts to the Worker at /api/contact ---------- */
{
  const form = document.getElementById('contact-form') as HTMLFormElement | null;
  const status = document.getElementById('form-status');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!status) return;
    const name = (form.querySelector('#f-name') as HTMLInputElement).value.trim();
    const email = (form.querySelector('#f-email') as HTMLInputElement).value.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
      status.textContent = 'Please add your name and a valid email.';
      status.className = 'form-note';
      return;
    }
    const button = form.querySelector('button[type="submit"]') as HTMLButtonElement | null;
    if (button) button.disabled = true;
    status.textContent = 'Sending...';
    status.className = 'form-note';
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(String(res.status));
      showDone(status, 'Message sent', `Thanks, ${name}. I'll reply to ${email} within 1 business day, and we can set up a free 20-minute chat if it helps.`);
      form.reset();
    } catch {
      status.textContent = "Sorry, that didn't send. Please try again in a minute.";
      status.className = 'form-note';
    } finally {
      if (button) button.disabled = false;
    }
  });
}

/* ---------- Free website check: same Worker, sent as a short enquiry ---------- */
{
  const form = document.getElementById('check-form') as HTMLFormElement | null;
  const status = document.getElementById('check-status');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!status) return;
    const name = (form.querySelector('#c-name') as HTMLInputElement).value.trim();
    const email = (form.querySelector('#c-email') as HTMLInputElement).value.trim();
    let url = (form.querySelector('#c-url') as HTMLInputElement).value.trim();
    if (url && !/^https?:\/\//i.test(url)) url = 'https://' + url;
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !/^https?:\/\/[^\s.]+\.\S+/i.test(url)) {
      status.textContent = 'Please add your name, a valid email and your website address.';
      status.className = 'form-note';
      return;
    }
    const button = form.querySelector('button[type="submit"]') as HTMLButtonElement | null;
    if (button) button.disabled = true;
    status.textContent = 'Sending...';
    status.className = 'form-note';
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name, email,
          need: 'Free 15-minute website check',
          message: `Website to check: ${url}`,
          website: (form.querySelector('input[name="website"]') as HTMLInputElement | null)?.value ?? '',
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      showDone(status, 'Website check requested', `Thanks, ${name}. I'll look at ${url} and email 3 quick suggestions to ${email} within 1 business day.`);
      form.reset();
    } catch {
      status.textContent = "Sorry, that didn't send. Please try again in a minute.";
      status.className = 'form-note';
    } finally {
      if (button) button.disabled = false;
    }
  });
}

/* ---------- Lite mode switch ---------- */
function syncLiteButtons() {
  $$('[data-lite-toggle]').forEach((b) => {
    const on = !isLite();
    b.setAttribute('aria-checked', String(on));
    b.setAttribute('title', on ? 'Turn animations off' : 'Turn animations on');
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
      gsap.set('[data-reveal],[data-intro],.hero h1 .ln > span,.words .w,.svc,.skill,.work,.wd > span,.diff,.big .ch,.photo,.work .art svg,.info-step,.info-flow i,.info-years i,.info-dots i,.info-models i,.info-ring .bar,.info-cap,.info-pin', { clearProps: 'all' });
    }
    syncLiteButtons();
  }),
);


/* ---------- Hero slider ---------- */
{
  const track = document.getElementById('slides');
  const slides = $$('.slide');
  const dots = $$<HTMLButtonElement>('.s-dot');
  const bars = dots.map((d) => d.querySelector<HTMLElement>('.s-bar i')!);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DWELL = 6.5;
  let active = 0;
  let auto = !isLite() && !reduce;
  let paused = false;
  let barTween: gsap.core.Tween | null = null;

  const focusables = (el: Element) => el.querySelectorAll<HTMLElement>('a, button');
  const markActive = (i: number) => {
    slides.forEach((sl, j) => {
      sl.setAttribute('aria-hidden', String(j !== i));
      focusables(sl).forEach((f) => (j === i ? f.removeAttribute('tabindex') : f.setAttribute('tabindex', '-1')));
    });
    dots.forEach((d, j) => {
      d.classList.toggle('on', j === i);
      d.classList.toggle('done', auto && j < i);
      d.classList.toggle('held', !auto);
      d.toggleAttribute('aria-current', j === i);
    });
  };

  const animateIn = (i: number) => {
    if (isLite() || reduce) return;
    const sl = slides[i];
    gsap.fromTo(sl.querySelectorAll('.s-copy > *'), { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.07, ease: 'power3.out', overwrite: true });
    gsap.fromTo(sl.querySelector('.s-art'), { scale: 0.92, rotate: i % 2 ? 2 : -2 }, { scale: 1, rotate: 0, duration: 1, ease: 'expo.out', overwrite: true });
    gsap.fromTo(sl.querySelectorAll('.s-art .a1, .s-art .a2, .s-art .a3'),
      { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'back.out(1.6)', overwrite: true });
  };

  let go: (i: number) => void = () => {};

  const runBar = () => {
    barTween?.kill();
    bars.forEach((b, j) => { if (j !== active) gsap.set(b, { clearProps: 'transform' }); });
    if (!auto) return;
    barTween = gsap.fromTo(bars[active], { scaleX: 0 }, { scaleX: 1, duration: DWELL, ease: 'none', onComplete: () => go(active + 1) });
    if (paused) barTween.pause();
  };

  go = (i: number) => {
    if (!track) return;
    const n = (i + slides.length) % slides.length;
    track.scrollTo({ left: n * track.clientWidth, behavior: reduce || isLite() ? 'auto' : 'smooth' });
    if (n !== active) { active = n; markActive(n); animateIn(n); }
    runBar();
  };

  const stopAuto = () => {
    auto = false;
    barTween?.kill();
    bars.forEach((b) => gsap.set(b, { clearProps: 'transform' }));
    markActive(active);
  };

  if (track && slides.length) {
    markActive(0);
    runBar();
    // Keep the active slide in step when someone swipes the slider.
    let t: number | undefined;
    track.addEventListener('scroll', () => {
      clearTimeout(t);
      t = window.setTimeout(() => {
        const i = Math.round(track.scrollLeft / track.clientWidth);
        if (i !== active) { active = i; markActive(i); animateIn(i); runBar(); }
      }, 90);
    }, { passive: true });
    track.addEventListener('pointerdown', () => stopAuto(), { passive: true });
    track.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      stopAuto();
      go(active + (e.key === 'ArrowRight' ? 1 : -1));
    });
    dots.forEach((d) => d.addEventListener('click', () => { stopAuto(); go(Number(d.dataset.go)); }));
    $$<HTMLButtonElement>('.s-arrow').forEach((b) => b.addEventListener('click', () => { stopAuto(); go(active + Number(b.dataset.dir)); }));
    // Pause while the mouse or keyboard focus is on the slider, the tab is hidden or the slider is off screen.
    const slider = track.closest('.slider')!;
    let hover = false, focus = false, away = false, hidden = false;
    const sync = () => {
      paused = hover || focus || away || hidden;
      if (barTween) { if (paused) barTween.pause(); else barTween.resume(); }
    };
    slider.addEventListener('pointerenter', (e) => { if ((e as PointerEvent).pointerType === 'mouse') { hover = true; sync(); } });
    slider.addEventListener('pointerleave', () => { hover = false; sync(); });
    slider.addEventListener('focusin', () => { focus = true; sync(); });
    slider.addEventListener('focusout', () => { focus = false; sync(); });
    document.addEventListener('visibilitychange', () => { hidden = document.hidden; sync(); });
    const seen = new IntersectionObserver((en) => { away = !en[0].isIntersecting; sync(); });
    seen.observe(slider);
    window.addEventListener('resize', () => track.scrollTo({ left: active * track.clientWidth, behavior: 'auto' }));
    window.addEventListener('gurk:lite', () => { if (isLite()) stopAuto(); });
    if (auto) animateIn(0);
  }
}

/* ---------- Motion (skipped in lite mode) ---------- */
if (!isLite()) {
  // Hero entrance
  const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
  intro
    .from('.hero h1 .ln > span', { yPercent: 115, duration: 1.2, stagger: 0.12 }, 0.15)
    .from('[data-intro]', { y: 24, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.45);

  // Section headings rise word by word
  $$('h2.display').forEach((h) => {
    h.removeAttribute('data-reveal');
    h.innerHTML = h.textContent!.trim().split(/\s+/).map((w) => `<span class="wd"><span>${w}</span></span>`).join(' ');
    gsap.from(h.querySelectorAll('.wd > span'), {
      yPercent: 110, rotate: 4, duration: 1, stagger: 0.06, ease: 'power4.out',
      scrollTrigger: { trigger: h, start: 'top 85%', once: true },
    });
  });

  // "How I'm different" rows slide in from alternate sides
  $$('.diff').forEach((el, i) => {
    el.removeAttribute('data-reveal');
    gsap.from(el, {
      x: i % 2 ? 80 : -80, opacity: 0, rotate: i % 2 ? 1.5 : -1.5, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  // Fade and lift things in as they arrive
  $$('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 40, opacity: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // Research line lights up word by word
  $$('[data-words]').forEach((el) => {
    gsap.fromTo(el.querySelectorAll('.w'), { opacity: 0.14 }, {
      opacity: 1, stagger: 0.12, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
    });
  });

  // Numbers count up
  $$('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const dec = Number(el.dataset.dec ?? 0);
    const suffix = el.textContent?.includes('%') ? '%' : '';
    const o = { v: 0 };
    gsap.to(o, {
      v: end, duration: 1.6, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => { el.textContent = o.v.toLocaleString('en-AU', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix; },
    });
  });

  // Research infographic: flow line, year bars, factor dots, model chips and the result ring
  {
    const info = document.querySelector<HTMLElement>('.info');
    if (info) {
      $$('[data-info]').forEach((el) => el.removeAttribute('data-reveal'));
      const tl = gsap.timeline({ scrollTrigger: { trigger: info, start: 'top 80%', once: true } });
      tl.from('.info-step', { y: 40, opacity: 0, duration: 0.7, stagger: 0.18, ease: 'power3.out' }, 0)
        .from('.info-flow i', { scaleX: 0, duration: 1.6, ease: 'power2.inOut' }, 0.2)
        .from('.info-years i', { scaleY: 0, duration: 0.5, stagger: 0.05, ease: 'back.out(2)' }, 0.4)
        .from('.info-dots i', { scale: 0, duration: 0.3, stagger: { each: 0.02, from: 'start' }, ease: 'back.out(3)' }, 0.6)
        .from('.info-dots i:not(.on)', { opacity: 0, duration: 0.4 }, 1.4)
        .from('.info-models i', { y: 12, opacity: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }, 0.9)
        .from('.info-models i.win', { scale: 0.6, duration: 0.6, ease: 'elastic.out(1, 0.5)' }, 1.5)
        .fromTo('.info-ring .bar', { strokeDasharray: '0 100' }, { strokeDasharray: '78.4 100', duration: 1.6, ease: 'power2.out' }, 1.2)
        .from('.info-cap', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, 2);
      gsap.to('.info-pin', { boxShadow: '0 0 0 10px rgba(255,200,69,0)', duration: 1.4, repeat: -1, ease: 'power1.out', delay: 2.4 });
    }
  }

  // Service cards stack and tilt as the next one slides over (wide screens)
  ScrollTrigger.matchMedia({
    '(min-width: 900px)': () => {
      const cards = $$('.svc');
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.to(card, {
          scale: 0.92, rotate: i % 2 ? 1.6 : -1.6, filter: 'brightness(.94)', ease: 'none',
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
      el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' }));
    });
  }

  // The research steps get a line that draws as you read
  $$('.steps-line').forEach((el) => {
    gsap.fromTo(el, { scaleY: 0 }, {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top 70%', end: 'bottom 60%', scrub: true },
    });
  });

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

  // Skill cards deal in like a hand of cards
  ScrollTrigger.batch('.skill', {
    start: 'top 88%', once: true,
    onEnter: (els) => gsap.from(els, { y: 80, rotate: (i) => (i % 2 ? 6 : -6), opacity: 0, stagger: 0.1, duration: 1, ease: 'back.out(1.4)' }),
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
        yPercent: 120, rotate: () => gsap.utils.random(-25, 25), opacity: 0, stagger: 0.04, duration: 1, ease: 'back.out(1.8)',
        scrollTrigger: { trigger: big, start: 'top 85%', once: true },
      });
    }
  }
}
