gsap.registerPlugin(ScrollTrigger, SplitText);

const $ = (s) => document.querySelector(s);
const $$ = (s) => gsap.utils.toArray(s);
const raiz = document.documentElement;
const ESTRECHO = '75%', ANCHO = '125%';

/* Menú */
const boton = $('#menu-btn');
const menu = $('#menu');
const reservarNegrita = () => menu.querySelectorAll('a').forEach((a) => { a.dataset.texto = a.textContent; });
reservarNegrita();
const abrirMenu = (abierto) => {
  menu.classList.toggle('abierto', abierto);
  boton.setAttribute('aria-expanded', String(abierto));
  boton.textContent = Idioma.t(abierto ? 'Cerrar' : 'Menú');
};
boton.addEventListener('click', () => abrirMenu(!menu.classList.contains('abierto')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') abrirMenu(false); });

/* Ajusta el cuerpo para que, con las letras abiertas al máximo, el texto llegue de borde a borde */
const ajustar = (el, lineas, tope = Infinity) => {
  const caja = getComputedStyle(el.parentElement);
  const libre = el.parentElement.clientWidth - parseFloat(caja.paddingLeft) - parseFloat(caja.paddingRight);
  const previo = el.style.getPropertyValue('--ancho');
  el.style.setProperty('--ancho', ANCHO);
  el.style.fontSize = '100px';
  const mayor = Math.max(...lineas.map((l) => l.getBoundingClientRect().width));
  el.style.fontSize = `${Math.min(tope, (libre / mayor) * 99)}px`;
  if (previo) el.style.setProperty('--ancho', previo); else el.style.removeProperty('--ancho');
};
const ajustarTitulares = () => {
  $$('.titular h2').forEach((h) => ajustar(h, [...h.children], innerHeight * 0.2));
  const h1 = $('h1');
  ajustar(h1, [...h1.children], innerHeight * (innerWidth > 960 ? 0.2 : 0.1));
  const correo = $('.correo');
  ajustar(correo, [correo]);
};

/* Cada card se detiene cuando ya se pudo leer su final y queda sola durante un tramo de lectura:
   algo más de media pantalla de scroll, o lo que necesite para detenerse antes de que asome la siguiente */
const ajustarPila = () => $$('.recorrido > li').forEach((li) => {
  const tope = Math.min(80, innerHeight - li.offsetHeight - 24);
  const llegada = innerHeight - li.offsetHeight - tope;
  const lectura = Math.max(innerHeight * 0.55, llegada + innerHeight * 0.15);
  li.style.setProperty('--tope', `${tope}px`);
  // La espera va en lo que sigue a la card: un margen propio la soltaría antes de quedar tapada
  if (li.nextElementSibling) li.nextElementSibling.style.setProperty('--espera', `${lectura}px`);
  else li.parentElement.style.setProperty('--cola', `${lectura}px`);
});

/* Mosaicos */
const TONOS = {
  celeste: ['#7fc2ea', '#84c6ed', '#79bde7'],
  claro: ['#cbe2f4', '#d1e6f6', '#c4def2'],
  marino: ['#17335a', '#143056', '#1b3962'],
  sol: ['#fbc537', '#fdc93f', '#f8c02e'],
};
let mosaicos = null;
const crearMosaicos = () => {
  const paneles = $$('.titular').map((t) => new Celdas(t.querySelector('.celdas'), {
    modo: 'panel', tonos: TONOS[Object.keys(TONOS).find((k) => t.classList.contains(k))],
  }));
  mosaicos = {
    portada: new Celdas($('.portada .celdas'), { modo: 'portada', foto: $('.retrato img'), piso: $('.portada-texto') }),
    paneles,
    contacto: new Celdas($('.contacto .celdas'), { modo: 'borde' }),
  };
};
const medirMosaicos = () => [mosaicos.portada, ...mosaicos.paneles, mosaicos.contacto].forEach((m) => m.medir());

/* Color de la cabecera y de la marca, y sección activa */
const capitulos = $$('main > section');
const enlaces = [...menu.querySelectorAll('a')];
const cabecera = $('.cabecera');
const marca = $('.marca');
const ubicar = () => {
  const alto = innerHeight, dos = innerWidth > 960;
  const tapas = capitulos.map((c) => c.getBoundingClientRect().top);
  const ultimo = (limite) => capitulos[Math.max(0, tapas.findLastIndex((t) => t <= limite))];
  const arriba = ultimo(alto * 0.12), contacto = arriba.id === 'contacto';
  // El panel empieza a cambiar apenas asoma el capítulo siguiente
  const enPanel = capitulos.filter((c, i) => c.id !== 'contacto' && tapas[i] < alto - 45).at(-1) ?? capitulos[0];
  const visible = dos && !contacto ? enPanel : arriba;
  cabecera.classList.toggle('solida', !contacto && scrollY > alto * 0.95);
  marca.classList.toggle('a-la-vista', visible.id !== 'inicio');
  marca.classList.toggle('clara', dos && !!visible.querySelector('.titular.marino'));
  const leyendo = ultimo(alto * 0.45);
  enlaces.forEach((a) => a.classList.toggle('activo', a.hash === `#${leyendo.id}`));
};

const iniciar = () => {
  ajustarTitulares();
  ajustarPila();
  raiz.classList.add('con-celdas');
  crearMosaicos();
  let ancho = innerWidth;
  addEventListener('resize', () => {
    // En celulares la barra del navegador cambia solo el alto: no se recalcula
    if (innerWidth === ancho && ancho <= 960) return;
    ancho = innerWidth;
    ajustarTitulares();
    ajustarPila();
    medirMosaicos();
    ubicar();
    ScrollTrigger.refresh();
  });
  addEventListener('scroll', ubicar, { passive: true });
  ScrollTrigger.addEventListener('refresh', ubicar);
  ubicar();

  // Al cambiar de idioma la portada se vuelve a armar ya encendida, sin repetir su entrada
  let conEntrada = true;
  const sinMovimiento = () => {
    raiz.classList.add('no-apilar');
    mosaicos.portada.nivel = 1;
    mosaicos.paneles.forEach((p) => { p.nivel = 0.35; });
    medirMosaicos();
    return () => raiz.classList.remove('no-apilar');
  };
  const conMovimiento = (ctx) => {
    const { mov, dos } = ctx.conditions;
    if (!mov) return;
    raiz.classList.add('mov');

    medirMosaicos();

    /* Apertura: las celdas se encienden desde la foto y, al bajar, dejan ver el panel y los datos */
    const { portada } = mosaicos;
    const estado = { entrada: 0, salida: 0 };
    const capa = $('.portada');
    const pintar = () => {
      portada.nivel = Math.min(estado.entrada, 1 - estado.salida);
      capa.style.visibility = estado.salida >= 1 ? 'hidden' : '';
      if (estado.salida < 1) portada.dibujar();
    };
    gsap.set('.retrato', { autoAlpha: 0 });
    const encendido = gsap.to(estado, {
      entrada: 1, duration: 1.4, ease: 'power2.inOut', onUpdate: pintar,
      onComplete: () => { if (dos) gsap.set('.retrato', { autoAlpha: 1 }); },
    });
    const nombre = gsap.fromTo('h1', { '--ancho': ESTRECHO, opacity: 0 }, { '--ancho': ANCHO, opacity: 1, duration: 1.5, delay: 0.35, ease: 'power3.inOut' });
    const textos = gsap.from('.portada-texto > :not(h1)', { y: 24, opacity: 0, duration: 0.8, stagger: 0.09, delay: 0.9, ease: 'power3.out' });
    if (!conEntrada) [encendido, nombre, textos].forEach((a) => a.totalProgress(1));

    const senal = gsap.fromTo(portada, { onda: 0 }, {
      onda: 1, duration: 3.4, ease: 'none', delay: 1.8, repeat: -1, repeatDelay: 1.8, onUpdate: pintar,
    });
    const palabras = new SplitText('.intro', { type: 'words', aria: 'none' }).words;
    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '.apertura', start: 'top top', end: 'bottom bottom', scrub: 0.4,
        onLeave: () => senal.pause(), onEnterBack: () => senal.resume(),
      },
    })
      .to('.portada-texto', { y: -70, autoAlpha: 0, duration: 0.2 }, 0)
      .to(estado, { salida: 1, duration: 0.55, onUpdate: pintar }, 0.02)
      .from(palabras, { opacity: 0, y: 22, duration: 0.1, stagger: 0.008 }, 0.3)
      .fromTo('.cifra', { '--ancho': ESTRECHO }, { '--ancho': '112%', duration: 0.18, stagger: 0.04 }, 0.56)
      .from('.cifras > div', { opacity: 0, y: 40, duration: 0.14, stagger: 0.04 }, 0.56)
      .to({}, { duration: 0.12 });

    /* Panel: el color baja mientras el contenido sube */
    $$('.capitulo').forEach((cap, i) => {
      const panel = cap.querySelector('.titular');
      const h2 = panel.querySelector('h2');
      if (dos) {
        gsap.fromTo(panel, { clipPath: 'inset(0% 0% 100% 0%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
          scrollTrigger: { trigger: cap, start: 'top bottom', end: 'top top', scrub: true },
        });
      }
      gsap.fromTo(h2, { '--ancho': ESTRECHO }, {
        '--ancho': ANCHO, ease: 'power1.inOut',
        scrollTrigger: { trigger: cap, start: dos ? 'top 45%' : 'top 80%', end: dos ? 'top -12%' : 'top 15%', scrub: 0.5 },
      });
      // La cobertura avanza con la lectura
      const mosaico = mosaicos.paneles[i];
      gsap.fromTo(mosaico, { nivel: 0 }, {
        nivel: 1, ease: 'none', onUpdate: () => mosaico.dibujar(),
        scrollTrigger: { trigger: cap, start: dos ? 'top 60%' : 'top bottom', end: dos ? 'bottom bottom' : 'top top', scrub: 0.5 },
      });
    });

    /* Textos que se abren al llegar */
    const abrir = (el, hasta) => gsap.fromTo(el, { '--ancho': ESTRECHO, opacity: 0 }, {
      '--ancho': hasta, opacity: 1, ease: 'power1.out',
      scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 60%', scrub: 0.5 },
    });
    $$('.fila h3').forEach((h) => abrir(h, '112%'));

    const lineas = new SplitText('.declaracion', { type: 'lines', mask: 'lines', aria: 'none' });
    gsap.from(lineas.lines, {
      yPercent: 110, duration: 1, stagger: 0.09, ease: 'power4.out',
      scrollTrigger: { trigger: '.declaracion', start: 'top 82%' },
    });

    /* Piezas sueltas que encajan en su lugar */
    const sueltas = [[60, 150, 5], [130, 190, -6]];
    $$('.grilla .card').forEach((c, i) => {
      const [x, y, rotation] = sueltas[i % 2];
      gsap.from(c, {
        x: dos ? x : 0, y: dos ? y : 80, rotation: dos ? rotation : rotation / 3, opacity: 0, ease: 'power2.out',
        scrollTrigger: { trigger: c, start: 'top bottom', end: 'top 62%', scrub: 0.5 },
      });
    });
    $$('.grupo').forEach((g, i) => gsap.from(g.querySelectorAll('.etiquetas li'), {
      x: (n) => (Celdas.azar(n, i) - 0.3) * (dos ? 260 : 70),
      y: (n) => 24 + Celdas.azar(i, n) * 70,
      rotation: (n) => (Celdas.azar(n + 3, i) - 0.5) * 36,
      opacity: 0, stagger: 0.05, ease: 'power2.out',
      scrollTrigger: { trigger: g, start: 'top 96%', end: 'top 68%', scrub: 0.5 },
    }));
    $$('.estudios li').forEach((e, i) => gsap.from(e, {
      xPercent: dos && i % 2 ? -60 : 0, y: 40, opacity: 0, ease: 'power2.out',
      scrollTrigger: { trigger: e, start: 'top bottom', end: 'top 74%', scrub: 0.5 },
    }));
    $$('.extras article').forEach((e) => gsap.from(e, {
      y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: e, start: 'top 92%' },
    }));

    /* Experiencia: la card anterior se retira mientras sube la siguiente, que se lee ya sola */
    const puestos = $$('.recorrido > li');
    puestos.slice(0, -1).forEach((li, i) => gsap.to(li.firstElementChild, {
      scale: 0.92, opacity: 0, ease: 'power1.in',
      scrollTrigger: { trigger: puestos[i + 1], start: 'top 80%', end: 'top 40%', scrub: true },
    }));

    const anio = $('.anio');
    const cuenta = { valor: +anio.textContent };
    const irA = (li) => gsap.to(cuenta, {
      valor: +li.dataset.anio, duration: 0.6, ease: 'power2.out', overwrite: true,
      onUpdate: () => { anio.textContent = Math.round(cuenta.valor); },
    });
    puestos.slice(1).forEach((li, i) => ScrollTrigger.create({
      trigger: li, start: 'top 50%', onEnter: () => irA(li), onLeaveBack: () => irA(puestos[i]),
    }));

    gsap.fromTo('.titulo-principal', { clipPath: 'inset(0% 55% 40% 0% round 10px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 10px)', ease: 'power1.out',
      scrollTrigger: { trigger: '.titulo-principal', start: 'top 95%', end: 'top 45%', scrub: 0.5 },
    });

    gsap.fromTo('.correo', { '--ancho': ESTRECHO }, {
      '--ancho': ANCHO, ease: 'none',
      scrollTrigger: { trigger: '.contacto', start: 'top 70%', end: 'top 5%', scrub: 0.5 },
    });

    return () => raiz.classList.remove('mov');
  };
  const animar = () => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: reduce)', sinMovimiento);
    mm.add({ mov: '(prefers-reduced-motion: no-preference)', dos: '(min-width: 60.01rem)' }, conMovimiento);
    return mm;
  };
  let animaciones = animar();

  /* Idioma: los textos cambian de largo, así que se desarma todo, se traduce y se vuelve a medir */
  const traducir = (idioma) => {
    // La lectura sigue en el mismo punto de la misma sección
    const linea = innerHeight * 0.45, alInicio = scrollY < 1;
    const leyendo = capitulos.findLast((c) => c.getBoundingClientRect().top <= linea) ?? capitulos[0];
    const antes = leyendo.getBoundingClientRect();
    const avance = (linea - antes.top) / antes.height;

    animaciones.revert();
    Idioma.aplicar(idioma);
    reservarNegrita();
    ajustarTitulares();
    ajustarPila();
    conEntrada = false;
    animaciones = animar();
    conEntrada = true;

    const ahora = leyendo.getBoundingClientRect();
    scrollTo({ top: alInicio ? 0 : scrollY + ahora.top + avance * ahora.height - linea, behavior: 'instant' });
    ScrollTrigger.refresh();
    // Lo que ya se había recorrido aparece terminado, sin repetir su animación
    ScrollTrigger.getAll().forEach((t) => {
      if (t.vars.scrub) t.getTween()?.progress?.(1); // con scrub: true no hay animación pendiente
      else if (t.progress > 0) t.animation?.progress(1);
    });
    ubicar();
  };
  $$('[data-idioma]').forEach((b) => b.addEventListener('click', () => {
    const { idioma } = b.dataset;
    if (idioma === Idioma.actual) return;
    Idioma.guardar(idioma);
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (quieto || !document.startViewTransition) traducir(idioma);
    else document.startViewTransition(() => traducir(idioma));
  }));

  /* Filtro de habilidades */
  $$('[data-filtro]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-filtro]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const visibles = $$('[data-perfil]').filter((c) => {
      c.hidden = b.dataset.filtro !== 'todo' && !c.dataset.perfil.split(' ').includes(b.dataset.filtro);
      return !c.hidden;
    });
    ScrollTrigger.refresh();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(visibles, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.04, ease: 'power3.out', overwrite: true });
  }));
};

// Las medidas dependen de la tipografía, y la portada, de la foto
Promise.allSettled([document.fonts.load('700 1em "Mona Sans"'), $('.retrato img').decode()]).then(iniciar);
