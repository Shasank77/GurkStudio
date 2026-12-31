// Drawings used in the hero and on the service pages.
// Pieces that animate sit in a plain <g class="aN">, with their position on an inner <g>,
// because the animation replaces the transform of the element it moves.
const J = '#6a3fd0', JL = '#a68bf5', LI = '#cbbdf7', SUN = '#ffc845', INK = '#16121f', NIGHT = '#1c1530', W = '#ffffff';
const browser = (x: number, y: number, w: number, h: number, bar = J) => `
  <g transform="translate(${x} ${y})">
    <rect width="${w}" height="${h}" rx="16" fill="${W}"/>
    <path d="M0 16a16 16 0 0 1 16-16h${w - 32}a16 16 0 0 1 16 16v14H0z" fill="${bar}"/>
    <circle cx="18" cy="15" r="4.5" fill="${W}" opacity=".8"/><circle cx="33" cy="15" r="4.5" fill="${W}" opacity=".55"/><circle cx="48" cy="15" r="4.5" fill="${W}" opacity=".35"/>
  </g>`;
export const art = {
  me: `<svg viewBox="0 0 480 380" role="img" aria-label="A website, a chart and a phone app, drawn together">
    <g class="a1">${browser(34, 58, 270, 196)}
      <rect x="58" y="112" width="132" height="16" rx="8" fill="${INK}"/>
      <rect x="58" y="140" width="190" height="10" rx="5" fill="${LI}"/><rect x="58" y="158" width="160" height="10" rx="5" fill="${LI}"/>
      <rect x="58" y="190" width="104" height="34" rx="17" fill="${SUN}"/></g>
    <g class="a2"><g transform="translate(250 176) rotate(6)">
      <rect width="176" height="150" rx="18" fill="${SUN}"/>
      <rect x="22" y="96" width="20" height="32" rx="4" fill="${INK}"/><rect x="52" y="72" width="20" height="56" rx="4" fill="${INK}"/>
      <rect x="82" y="84" width="20" height="44" rx="4" fill="${INK}"/><rect x="112" y="40" width="20" height="88" rx="4" fill="${W}"/>
      <rect x="22" y="22" width="70" height="10" rx="5" fill="${INK}" opacity=".35"/></g></g>
    <g class="a3"><g transform="translate(330 30) rotate(-8)">
      <rect width="104" height="190" rx="22" fill="${INK}"/><rect x="9" y="12" width="86" height="166" rx="15" fill="${LI}"/>
      <rect x="22" y="34" width="60" height="38" rx="8" fill="${J}"/>
      <rect x="22" y="84" width="60" height="9" rx="4.5" fill="${W}"/><rect x="22" y="101" width="44" height="9" rx="4.5" fill="${W}"/>
      <rect x="22" y="140" width="60" height="22" rx="11" fill="${SUN}"/></g></g>
  </svg>`,
  care: `<svg viewBox="0 0 480 380" role="img" aria-label="A website with its regular checks ticked off">
    <g class="a1"><g transform="translate(60 62)"><rect width="310" height="236" rx="16" fill="#fff"/><path d="M0 16A16 16 0 0 1 16 0h278a16 16 0 0 1 16 16v18H0z" fill="#16121f"/><circle cx="20" cy="17" r="4" fill="#ffc845"/><circle cx="35" cy="17" r="4" fill="#cbbdf7"/><circle cx="50" cy="17" r="4" fill="#cbbdf7"/>
      <g fill="#efecf6"><rect x="24" y="58" width="262" height="44" rx="12"/><rect x="24" y="114" width="262" height="44" rx="12"/><rect x="24" y="170" width="262" height="44" rx="12"/></g>
      <g fill="#6a3fd0"><circle cx="50" cy="80" r="13"/><circle cx="50" cy="136" r="13"/></g><circle cx="50" cy="192" r="12" fill="none" stroke="#6a3fd0" stroke-width="3"/>
      <g fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"><path d="M44 80l5 5 8-9"/><path d="M44 136l5 5 8-9"/></g>
      <g fill="#16121f"><rect x="78" y="75" width="120" height="10" rx="5"/><rect x="78" y="131" width="150" height="10" rx="5"/><rect x="78" y="187" width="96" height="10" rx="5"/></g></g></g>
    <g class="a2"><g transform="translate(372 266)"><circle r="58" fill="#ffc845"/><g fill="none" stroke="#16121f" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M24-14A28 28 0 1 0 28 6"/><path d="M27-32v19H8"/></g></g></g>
  </svg>`,
  web: `<svg viewBox="0 0 480 380" role="img" aria-label="A small business website with a booking button">
    <g class="a1">${browser(40, 40, 400, 290, INK)}
      <rect x="40" y="70" width="400" height="120" fill="${J}"/>
      <rect x="70" y="100" width="170" height="18" rx="9" fill="${W}"/><rect x="70" y="128" width="130" height="10" rx="5" fill="${LI}"/>
      <rect x="70" y="150" width="96" height="26" rx="13" fill="${SUN}"/>
      <circle cx="350" cy="130" r="40" fill="${JL}"/><circle cx="372" cy="112" r="16" fill="${SUN}"/></g>
    <g class="a2"><rect x="70" y="212" width="104" height="92" rx="12" fill="${LI}"/><rect x="188" y="212" width="104" height="92" rx="12" fill="${LI}"/><rect x="306" y="212" width="104" height="92" rx="12" fill="${LI}"/>
      <rect x="84" y="280" width="60" height="9" rx="4.5" fill="${J}"/><rect x="202" y="280" width="60" height="9" rx="4.5" fill="${J}"/><rect x="320" y="280" width="60" height="9" rx="4.5" fill="${J}"/></g>
    <g class="a3"><g transform="translate(330 250) rotate(-6)"><rect width="128" height="48" rx="24" fill="${SUN}" stroke="${INK}" stroke-width="3"/>
      <rect x="24" y="19" width="60" height="10" rx="5" fill="${INK}"/><path d="M96 16l10 8-10 8" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></g>
  </svg>`,
  data: `<svg viewBox="0 0 480 380" role="img" aria-label="A dashboard with bar charts and a trend line">
    <g class="a1"><rect x="40" y="44" width="400" height="292" rx="22" fill="#2a2140"/>
      <rect x="66" y="70" width="120" height="12" rx="6" fill="${LI}" opacity=".5"/>
      ${[60, 96, 78, 130, 112, 176].map((h, i) => `<rect x="${70 + i * 46}" y="${300 - h}" width="30" height="${h}" rx="6" fill="${i === 5 ? SUN : JL}"/>`).join('')}
      <path d="M70 300H410" stroke="${LI}" stroke-opacity=".35" stroke-width="2"/></g>
    <g class="a2"><path d="M85 214L131 182L177 196L223 146L269 160L315 106" fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="315" cy="106" r="8" fill="${SUN}" stroke="${W}" stroke-width="3"/></g>
    <g class="a3"><g transform="translate(318 58) rotate(5)"><rect width="128" height="76" rx="16" fill="${SUN}"/>
      <rect x="18" y="18" width="50" height="9" rx="4.5" fill="${INK}" opacity=".4"/>
      <path d="M22 56l16-16 12 10 22-22" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M62 28h12v12" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></g>
  </svg>`,
  app: `<svg viewBox="0 0 480 380" role="img" aria-label="A phone app with a checklist">
    <g class="a1"><g transform="translate(150 22)"><rect width="180" height="336" rx="34" fill="${INK}"/><rect x="12" y="16" width="156" height="304" rx="24" fill="${W}"/>
      <rect x="30" y="40" width="96" height="14" rx="7" fill="${INK}"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="30" y="${76 + i * 52}" width="120" height="40" rx="10" fill="${i < 2 ? LI : '#f1edf9'}"/>
        <circle cx="50" cy="${96 + i * 52}" r="9" fill="${i < 2 ? J : W}" stroke="${J}" stroke-width="2"/>
        ${i < 2 ? `<path d="M45 ${96 + i * 52}l4 4 7-8" fill="none" stroke="${W}" stroke-width="2.5" stroke-linecap="round"/>` : ''}
        <rect x="68" y="${92 + i * 52}" width="66" height="8" rx="4" fill="${J}" opacity="${i < 2 ? 1 : .35}"/>`).join('')}
      <rect x="30" y="286" width="120" height="22" rx="11" fill="${SUN}"/></g></g>
    <g class="a2"><g transform="translate(52 96) rotate(-10)"><rect width="104" height="104" rx="22" fill="${J}"/>
      <rect x="26" y="26" width="22" height="22" rx="5" fill="${W}"/><rect x="56" y="26" width="22" height="22" rx="5" fill="${SUN}"/>
      <rect x="26" y="56" width="22" height="22" rx="5" fill="${SUN}"/><rect x="56" y="56" width="22" height="22" rx="5" fill="${W}"/></g></g>
    <g class="a3"><g transform="translate(338 210) rotate(8)"><rect width="100" height="100" rx="50" fill="${SUN}"/>
      <path d="M30 52l14 14 28-30" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g></g>
  </svg>`,
};
