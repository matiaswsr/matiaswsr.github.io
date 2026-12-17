const $$ = (s) => document.querySelectorAll(s);

// Menú móvil
const boton = document.getElementById('menu-btn');
const menu = document.getElementById('menu-movil');
const cerrarMenu = () => { menu.classList.add('hidden'); boton.setAttribute('aria-expanded', 'false'); };
boton.addEventListener('click', () => {
  const oculto = menu.classList.toggle('hidden');
  boton.setAttribute('aria-expanded', String(!oculto));
});
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', cerrarMenu));

// Barra de progreso
const barra = document.getElementById('progreso');
const avance = () => {
  const total = document.documentElement.scrollHeight - innerHeight;
  barra.style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`;
};
addEventListener('scroll', avance, { passive: true });
avance();

// Aparición al hacer scroll
const io = new IntersectionObserver((entradas) => entradas.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('visible');
  io.unobserve(e.target);
}), { threshold: 0.1 });
$$('.reveal').forEach((el) => io.observe(el));

// Filtro de habilidades por perfil
$$('[data-filtro]').forEach((b) => b.addEventListener('click', () => {
  $$('[data-filtro]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $$('[data-perfil]').forEach((c) => {
    const ver = b.dataset.filtro === 'todo' || c.dataset.perfil.includes(b.dataset.filtro);
    c.classList.toggle('hidden', !ver);
  });
}));
