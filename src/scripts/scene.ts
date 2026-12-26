// The 3D scene is a big download, so it is only fetched when animations are on,
// and only after the page itself is ready.
async function loadScene() {
  const host = document.getElementById('scene');
  if (!host || document.documentElement.classList.contains('lite')) return;
  const [{ createRoot }, { createElement }, { default: Scene }] = await Promise.all([
    import('react-dom/client'),
    import('react'),
    import('../components/Scene.tsx'),
  ]);
  createRoot(host).render(createElement(Scene));
}
const whenIdle = () => ('requestIdleCallback' in window ? requestIdleCallback(() => loadScene(), { timeout: 2500 }) : setTimeout(loadScene, 300));
if (document.readyState === 'complete') whenIdle();
else window.addEventListener('load', whenIdle, { once: true });
