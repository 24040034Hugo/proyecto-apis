// Navegación entre secciones
const links = document.querySelectorAll('nav a');
const secciones = document.querySelectorAll('.seccion');

links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = link.dataset.seccion;

    links.forEach(l => l.classList.remove('active'));
    link.classList.add('active');

    secciones.forEach(s => s.classList.remove('activa'));
    const seccion = document.getElementById(target);
    if (seccion) seccion.classList.add('activa');

    // Inicializar mapa solo cuando se abre por primera vez
    if (target === 'geo' && !window._mapInited) {
      initGeo();
      window._mapInited = true;
    }
  });
});

// Inicializar mapa al cargar (sección activa por defecto)
window.addEventListener('load', () => {
  initGeo();
  window._mapInited = true;
});
