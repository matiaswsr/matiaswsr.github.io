// Celdas hexagonales, como el mapa de cobertura de una red móvil. Tres usos:
//   portada: mosaico completo con la foto; `nivel` 1 → 0 lo disuelve
//   panel:   la cobertura baja por el panel a medida que se lee la sección (`nivel` 0 → 1)
//   borde:   mosaico completo cuyo borde superior se deshace en celdas sueltas
class Celdas {
  static CELESTES = ['#8ccbf0', '#84c5ec', '#95d0f3', '#7bbde7', '#a1d6f5'];

  constructor(lienzo, { modo, tonos = Celdas.CELESTES, foto = null, piso = null }) {
    Object.assign(this, { lienzo, modo, tonos, foto, piso, nivel: 0, onda: -1 });
    this.ctx = lienzo.getContext('2d');
    this.medir();
  }

  // Azar repetible: cada celda conserva su tono al cambiar el tamaño
  static azar(a, b) {
    const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return n - Math.floor(n);
  }
  static suave(t) {
    const x = Math.min(1, Math.max(0, t));
    return x * x * (3 - 2 * x);
  }

  medir() {
    const W = this.lienzo.clientWidth, H = this.lienzo.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    Object.assign(this, { W, H, dpr });
    this.lienzo.width = Math.round(W * dpr);
    this.lienzo.height = Math.round(H * dpr);
    const R = this.R = this.modo === 'panel' ? Math.max(26, W / 11) : Math.max(22, Math.min(W, H) / 17);
    if (this.foto) this.prepararFoto();

    const ancho = Math.sqrt(3) * R, diagonal = Math.hypot(W, H);
    const [ox, oy] = this.origen ?? [0, 0];
    this.celdas = [];
    for (let f = 0; f * 1.5 * R < H + R; f++) {
      for (let c = 0; c * ancho < W + ancho; c++) {
        const x = c * ancho + (f % 2 ? ancho / 2 : 0), y = f * 1.5 * R;
        const r = Celdas.azar(c, f);
        this.celdas.push({
          x, y, r,
          tono: Math.floor(Celdas.azar(f, c + 9) ** 1.5 * this.tonos.length),
          foto: this.foto ? this.enFoto(x, y, r) : false,
          // Se despeja primero la esquina inferior derecha; lo último es el borde de la foto
          turno: Math.hypot(W - x, H - y) / diagonal * 0.85 + r * 0.15,
          lejos: Math.hypot(x - ox, y - oy) / diagonal,
        });
      }
    }
    this.dibujar();
  }

  // En pantallas angostas la foto ocupa lo que deja libre el texto (`piso`);
  // en las anchas calza al píxel con la del panel fijo que está debajo
  prepararFoto() {
    const { W, H, dpr, ctx } = this;
    const vertical = W <= 960, panel = W * 0.42;
    const lado = vertical ? Math.min(W, H * 0.5, this.piso.offsetTop - 60) : Math.max(H, panel);
    const x = vertical ? W - lado : -(lado - panel) * 0.52;
    const y = vertical ? 56 : -(lado - H) * 0.5;
    this.marco = { lado, x, y, vertical, panel };
    this.origen = [x + lado * 0.52, y + lado * 0.5];
    const copia = document.createElement('canvas');
    copia.width = copia.height = Math.ceil(lado * dpr);
    const c = copia.getContext('2d');
    c.imageSmoothingQuality = 'high';
    c.drawImage(this.foto, 0, 0, copia.width, copia.height);
    this.patron = ctx.createPattern(copia, 'no-repeat');
    this.patron.setTransform(new DOMMatrix([1 / dpr, 0, 0, 1 / dpr, x, y]));
  }

  enFoto(x, y, r) {
    const { lado, x: fx, y: fy, vertical, panel } = this.marco, { R } = this;
    if (vertical) {
      const u = (x - fx) / lado, v = (y - fy) / lado, borde = R * 0.9 / lado;
      if (v < borde || v > 1 - borde || (fx > 1 && u < borde)) return false;
      return r < Math.min(fx > 1 ? (u - 0.02) / 0.2 : 1, (1 - v) / 0.16);
    }
    const fin = fx + lado - R * 0.88;
    if (x > fin) return false;
    return x < panel - R || r < 1 - (x - panel + R) / (fin - panel + R) * 0.75;
  }

  escala(c) {
    const { modo, nivel, H } = this;
    if (modo === 'portada') return 1 - Celdas.suave(((1 - nivel) * 1.4 - c.turno) / 0.4);
    if (modo === 'panel') return Celdas.suave((nivel * 1.35 + 0.3 - c.y / H - c.r * 0.12) / 0.5);
    // El borde ocupa lo que sobresale de la sección (34vh)
    return Celdas.suave((c.y / (innerHeight * 0.34) - c.r * 0.18) / 0.72);
  }

  dibujar() {
    const { ctx, W, H, R, dpr, tonos } = this;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const grupos = tonos.map(() => []), retrato = [], brillo = [];
    for (const c of this.celdas) {
      const e = this.escala(c);
      if (e <= 0.01) continue;
      const h = [c.x, c.y, R * e * 1.02];
      (c.foto ? retrato : grupos[c.tono]).push(h);
      if (!c.foto && this.onda >= 0) {
        const cerca = 1 - Math.abs(c.lejos - this.onda) * Math.hypot(W, H) / (R * 3.5);
        if (cerca > 0) brillo.push([h, cerca * (1 - this.onda) * 0.5]);
      }
    }
    grupos.forEach((g, i) => this.pintar(g, tonos[i]));
    brillo.forEach(([h, a]) => this.pintar([h], `rgba(255,255,255,${a})`));
    if (retrato.length) this.pintar(retrato, this.patron);
  }

  pintar(lista, relleno) {
    const { ctx } = this;
    ctx.beginPath();
    for (const [x, y, r] of lista) {
      const a = r * 0.8660254;
      ctx.moveTo(x, y - r);
      ctx.lineTo(x + a, y - r / 2);
      ctx.lineTo(x + a, y + r / 2);
      ctx.lineTo(x, y + r);
      ctx.lineTo(x - a, y + r / 2);
      ctx.lineTo(x - a, y - r / 2);
      ctx.closePath();
    }
    ctx.fillStyle = relleno;
    ctx.fill();
  }
}
