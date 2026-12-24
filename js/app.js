const TEL = '56992076380';
// clave, nombre, para quién, fondo, color de la letra, tinta (o: oscura, b: blanca), qué trae
const D = [
  ['faraon', 'Faraón', 'Hombre', '#0a7c84', '#ffd84d', 'b', 'Tocado rayado, túnica negra y cinturón dorado'],
  ['bufona', 'Bufona', 'Mujer', '#ff9cc2', '#17662f', 'o', 'Vestido verde y negro con rombos y gorro de dos puntas'],
  ['mexicano', 'Mexicano', 'Niño', '#d8391a', '#ffd252', 'b', 'Sombrero, chaquetilla bordada y pantalón'],
  ['dama', 'Dama antigua', 'Mujer', '#f2c14e', '#6d3796', 'o', 'Vestido morado drapeado con falda de vuelos'],
  ['romano', 'Romano', 'Hombre', '#8ed1f2', '#b3202a', 'o', 'Casco con penacho, armadura y capa roja'],
  ['espanola', 'Española', 'Niña', '#ffd23f', '#d81e2c', 'o', 'Vestido negro con vuelos rojos a lunares'],
  ['rey', 'Rey', 'Hombre', '#0f7b62', '#ffd66b', 'b', 'Casaca roja con charreteras y banda dorada'],
  ['sesenta', 'Años sesenta', 'Mujer', '#8be0cb', '#c8142e', 'o', 'Falda a lunares, cinturón y pañuelo rojo'],
  ['soldadito', 'Soldadito', 'Niño', '#ffb7a1', '#1d2b64', 'o', 'Sombrero bicornio y chaqueta con pechera roja'],
  ['cleopatra', 'Cleopatra', 'Mujer', '#3350d6', '#f3e36b', 'b', 'Corona, collar tejido y mangas doradas de tul'],
  ['momia', 'Momia', 'Hombre', '#f6952b', '#3b1d5a', 'o', 'Traje completo de vendas, de la cabeza a los pies'],
  ['abejita', 'Abejita', 'Niña', '#a9dcf7', '#1c1424', 'o', 'Vestido a rayas con falda y borde amarillo'],
  ['corazones', 'Reina de corazones', 'Mujer', '#f6c6d8', '#d3122a', 'o', 'Vestido rojo con corazones, damero y cuello alto'],
  ['reyn', 'Reyecito', 'Niño', '#1b7a4b', '#ffe06b', 'b', 'Capa roja, corona y traje amarillo'],
  ['presa', 'Presa', 'Mujer', '#ff6b2c', '#1c1424', 'o', 'Vestido a rayas blancas y negras con gorro'],
  ['arlequin', 'Arlequín', 'Hombre', '#f5de3d', '#5b2a86', 'o', 'Traje verde metálico con gorro de cuernos'],
  ['torero', 'Torero', 'Niño', '#c9184a', '#f9c74f', 'b', 'Traje de luces dorado con montera'],
  ['pirata', 'Pirata', 'Mujer', '#6ec1e4', '#1c1424', 'o', 'Vestido rojo, corsé negro y sombrero de calavera'],
  ['cardenal', 'Cardenal', 'Hombre', '#cde7b0', '#a1122f', 'o', 'Túnica roja, estola blanca y mitra'],
  ['roquera', 'Roquera', 'Niña', '#ffe14a', '#d1066a', 'o', 'Chaqueta con tachas y falda de tul fucsia'],
  ['ladyblue', 'Lady Blue', 'Mujer', '#ffc79a', '#1737a8', 'o', 'Vestido azul con cordón blanco y sombrero alto'],
  ['roquero', 'Roquero', 'Niño', '#ff5a5f', '#1c1424', 'o', 'Chaqueta con tachas y pantalón negro'],
  ['reina', 'Reina', 'Mujer', '#0f7466', '#f7e27c', 'b', 'Vestido dorado y capa con cuello alto'],
  ['medieval', 'Medieval', 'Niña', '#a9e0d0', '#a53d0a', 'o', 'Vestido negro con pechera dorada acordonada'],
].map(([k, n, para, fondo, letra, t, trae]) => ({ k, n, para, fondo, letra, tinta: t === 'b' ? '#ffffff' : '#1c1424', trae }));
const ANCHOS = ['mexicano', 'corazones', 'soldadito', 'cleopatra'];
// foto de curso: clave, centro en % del ancho y alto en % (los altos van atrás)
const ELENCO = [['arlequin', 15, 88], ['ladyblue', 40, 92], ['momia', 65, 86], ['faraon', 89, 90], ['romano', 7, 58], ['bufona', 29, 62], ['cardenal', 78, 58], ['soldadito', 54, 56]];

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const vars = d => `--fondo:${d.fondo};--letra:${d.letra};--tinta:${d.tinta}`;
const guardado = () => { try { return JSON.parse(localStorage.getItem('perchero')) || {}; } catch { return {}; } };
let perchero = guardado();

/* Escena: el nombre se ajusta al ancho midiendo la tinta real de cada tipografía */
const escena = $('.escena'), nombre = $('.nombre'), traje = $('.traje'), percha = $('.percha'), riel = $('.riel ul');
let actual = 0;
const lienzo = document.createElement('canvas').getContext('2d');
async function dibujarNombre() {
  const d = D[actual], W = nombre.clientWidth, H = nombre.clientHeight;
  if (!W) return;
  await document.fonts.load(`100px "l-${d.k}"`, d.n).catch(() => {});
  if (d !== D[actual]) return;
  lienzo.font = `100px "l-${d.k}"`;
  const lineas = W < 760 && d.n.includes(' ') ? d.n.split(/ (?!de )(?=\S+$)| (?=corazones)/) : [d.n];
  const m = lineas.map(l => lienzo.measureText(l));
  const ancho = m.map(x => x.actualBoundingBoxLeft + x.actualBoundingBoxRight), alto = m.map(x => x.actualBoundingBoxAscent + x.actualBoundingBoxDescent);
  const esc = Math.min((W * .95) / Math.max(...ancho), (H * (W < 760 ? .9 : .98)) / (alto.reduce((a, b) => a + b, 0) + 14 * (lineas.length - 1)));
  let y = (H - (alto.reduce((a, b) => a + b, 0) + 14 * (lineas.length - 1)) * esc) / 2;
  nombre.setAttribute('viewBox', `0 0 ${W} ${H}`);
  nombre.innerHTML = lineas.map((l, i) => {
    const x = (W - ancho[i] * esc) / 2 + m[i].actualBoundingBoxLeft * esc, base = y + m[i].actualBoundingBoxAscent * esc;
    y += (alto[i] + 14) * esc;
    return `<text x="${x}" y="${base}" font-size="${100 * esc}" style="font-family:'l-${d.k}'">${l}</text>`;
  }).join('');
}
function poner(i, dir = 1, animar = true) {
  actual = (i + D.length) % D.length;
  const d = D[actual];
  escena.style.cssText = vars(d);
  document.body.style.setProperty('--fondo-barra', d.fondo);
  document.body.style.setProperty('--tinta-barra', d.tinta);
  $('.ficha-para').textContent = d.para;
  $('.ficha-nombre').textContent = d.n;
  $('.ficha-detalle').textContent = d.trae;
  const nuevo = traje.cloneNode();
  const sale = $$('.traje', percha).at(-1);
  nuevo.src = `img/${d.k}.webp`;
  nuevo.alt = `Disfraz de ${d.n.toLowerCase()}: ${d.trae.toLowerCase()}`;
  if (animar && !quieto) {
    sale.animate([{ transform: 'none' }, { transform: `translateX(${-70 * dir}vw) rotate(${8 * dir}deg)` }], { duration: 420, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'forwards' }).onfinish = () => sale.remove();
    const entra = () => nuevo.animate([
      { transform: `translateX(${70 * dir}vw) rotate(${-9 * dir}deg)`, easing: 'cubic-bezier(.1,.7,.3,1)' },
      { transform: `translateX(0) rotate(${5 * dir}deg)`, offset: .5, easing: 'ease-in-out' },
      { transform: `translateX(0) rotate(${-2.6 * dir}deg)`, offset: .7, easing: 'ease-in-out' },
      { transform: `translateX(0) rotate(${1.1 * dir}deg)`, offset: .86, easing: 'ease-in-out' },
      { transform: 'none' }], { duration: 1150, delay: 60, fill: 'backwards' });
    nuevo.decode().then(entra, entra);
    percha.append(nuevo);
  } else { sale.replaceWith(nuevo); }
  dibujarNombre();
  $$('button', riel).forEach((b, j) => b.setAttribute('aria-current', j === actual));
  const li = riel.children[actual];
  riel.scrollTo({ left: li.offsetLeft - (riel.clientWidth - li.offsetWidth) / 2, behavior: quieto || !animar ? 'auto' : 'smooth' });
  [1, -1].forEach(s => { new Image().src = `img/${D[(actual + s + D.length) % D.length].k}.webp`; });
  pintarBotones();
}
riel.innerHTML = D.map(d => `<li><button type="button" aria-label="${d.n}, ${d.para.toLowerCase()}"><img src="img/${d.k}-r.webp" alt="" decoding="async" fetchpriority="low"></button></li>`).join('');
riel.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { const i = $$('button', riel).indexOf(b); if (i !== actual) poner(i, i > actual ? 1 : -1); } });
$$('[data-paso]').forEach(b => b.addEventListener('click', () => poner(actual + +b.dataset.paso, +b.dataset.paso)));
escena.addEventListener('keydown', e => { if (e.key === 'ArrowRight') poner(actual + 1, 1); if (e.key === 'ArrowLeft') poner(actual - 1, -1); });
let x0 = null;
$('.tablado').addEventListener('pointerdown', e => { x0 = e.target.closest('a,button') ? null : e.clientX; });
addEventListener('pointerup', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 45) poner(actual + (e.clientX < x0 ? 1 : -1), e.clientX < x0 ? 1 : -1); x0 = null; });
new ResizeObserver(dibujarNombre).observe(nombre);

/* Catálogo */
const cuadros = $('.cuadros');
cuadros.innerHTML = D.map(d => `<article class="cuadro${ANCHOS.includes(d.k) ? ' ancho' : ''}" data-para="${d.para}" style="${vars(d)}">
  <header><h3 style="font-family:'l-${d.k}',Gabarito,sans-serif">${d.n}</h3><p>${d.para}</p></header>
  <img src="img/${d.k}-c.webp" alt="${d.trae}" loading="lazy" decoding="async">
  <button type="button" data-k="${d.k}"><span class="mas" aria-hidden="true"></span><span class="texto"></span></button></article>`).join('');
cuadros.addEventListener('click', e => { const b = e.target.closest('button'); if (b) alternar(b.dataset.k); });
const filtros = $('.filtros');
filtros.innerHTML = ['Todos', 'Mujer', 'Hombre', 'Niña', 'Niño'].map((f, i) => `<button type="button" aria-pressed="${!i}">${f} <span>${i ? D.filter(d => d.para === f).length : D.length}</span></button>`).join('');
filtros.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const f = b.firstChild.textContent.trim();
  $$('button', filtros).forEach(x => x.setAttribute('aria-pressed', x === b));
  cuadros.classList.toggle('filtrado', f !== 'Todos');
  $$('.cuadro').forEach(c => { c.hidden = f !== 'Todos' && c.dataset.para !== f; });
});

/* Perchero: lista de consulta que se manda en un solo mensaje */
const dialogo = $('.perchero'), toast = $('.toast');
let reloj;
function avisar(t) { toast.textContent = t; toast.hidden = false; clearTimeout(reloj); reloj = setTimeout(() => { toast.hidden = true; }, 2200); }
function guardar() { try { localStorage.setItem('perchero', JSON.stringify(perchero)); } catch { /* sin almacenamiento, la lista dura esta visita */ } }
function alternar(k) {
  const d = D.find(x => x.k === k);
  if (k in perchero) { delete perchero[k]; avisar(`${d.n} salió de tu perchero`); } else { perchero[k] = ''; avisar(`${d.n} quedó en tu perchero`); }
  guardar(); pintar();
}
function pintarBotones() {
  $$('.cuadro button').forEach(b => { const si = b.dataset.k in perchero; b.setAttribute('aria-pressed', si); $('.texto', b).textContent = `${si ? 'Quitar' : 'Agregar'} ${D.find(d => d.k === b.dataset.k).n}`; });
  $('[data-agregar]').textContent = D[actual].k in perchero ? 'Quitar de mi perchero' : 'Agregar a mi perchero';
}
function pintar() {
  const l = D.filter(d => d.k in perchero);
  $$('[data-cuenta]').forEach(c => { c.textContent = l.length; });
  $('.perchero-lista').innerHTML = l.map(d => `<li style="${vars(d)}"><span class="mini"><img src="img/${d.k}-r.webp" alt=""></span><div><h3>${d.n}</h3><p>${d.para}</p><label>Talla o edad<input type="text" maxlength="20" data-talla="${d.k}"></label></div><button type="button" data-quitar="${d.k}" aria-label="Quitar ${d.n}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></li>`).join('');
  $$('[data-talla]').forEach(i => { i.value = perchero[i.dataset.talla]; });
  $('.perchero-vacio').hidden = l.length > 0;
  $('.perchero-form').hidden = l.length === 0;
  pintarBotones();
}
$('[data-agregar]').addEventListener('click', () => alternar(D[actual].k));
$$('[data-perchero]').forEach(b => b.addEventListener('click', () => { pintar(); dialogo.showModal(); }));
$('[data-cerrar]').addEventListener('click', () => dialogo.close());
dialogo.addEventListener('click', e => { if (e.target === dialogo) dialogo.close(); });
$('.perchero-lista').addEventListener('click', e => { const b = e.target.closest('[data-quitar]'); if (b) alternar(b.dataset.quitar); });
$('.perchero-lista').addEventListener('input', e => { perchero[e.target.dataset.talla] = e.target.value; guardar(); });
const fecha = v => v ? new Date(v + 'T12:00').toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' }) : '';
const whatsapp = t => open(`https://wa.me/${TEL}?text=${encodeURIComponent(t)}`, '_blank', 'noopener');
$('.perchero-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target), l = D.filter(d => d.k in perchero);
  whatsapp([`Hola${f.get('nombre') ? ', soy ' + f.get('nombre').trim() : ''}. Quiero consultar por estos disfraces:`, ...l.map(d => `• ${d.n} (${d.para.toLowerCase()})${perchero[d.k].trim() ? ', talla o edad: ' + perchero[d.k].trim() : ''}`), f.get('fecha') ? `Es para el ${fecha(f.get('fecha'))}.` : '', '¿Los tienen disponibles y cuánto cuesta el arriendo?'].filter(Boolean).join('\n'));
});
$('.cotizar').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target), n = +f.get('personas'), tema = f.get('tema').trim(), a = $('.aviso', e.target);
  const falta = !(n >= 2) ? ['personas', 'Escribe para cuántas personas es, desde 2.'] : !tema ? ['tema', 'Cuéntanos el tema o los personajes que buscas.'] : null;
  $$('input', e.target).forEach(i => i.removeAttribute('aria-invalid'));
  a.hidden = !falta;
  if (falta) { a.textContent = falta[1]; const i = e.target.elements[falta[0]]; i.setAttribute('aria-invalid', 'true'); i.focus(); return; }
  whatsapp(`Hola. Quiero cotizar disfraces para ${f.get('tipo')}: ${n} personas${f.get('fecha') ? ', para el ' + fecha(f.get('fecha')) : ''}. Tema: ${tema}.`);
});
const hoy = new Date().toLocaleDateString('sv', { timeZone: 'America/Santiago' });
$$('input[type=date]').forEach(i => { i.min = hoy; });

/* Elenco del bloque de grupos */
$('.elenco').innerHTML = ELENCO.map(([k, x, h]) => `<img src="img/${k}-c.webp" style="left:${x}%;height:${h}%" alt="" loading="lazy" decoding="async">`).join('');

/* Abierto o cerrado, con la hora de Santiago */
const TURNOS = [[540, 750], [870, 1110]], DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const hm = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
function estado() {
  const s = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Santiago' })), dia = s.getDay(), min = s.getHours() * 60 + s.getMinutes();
  const habil = d => d > 0 && d < 6, ya = habil(dia) && TURNOS.find(([a, c]) => min >= a && min < c), luego = habil(dia) && TURNOS.find(([a]) => min < a);
  let t;
  if (ya) t = `Abierto ahora, hasta las ${hm(ya[1])}`;
  else if (luego) t = `Cerrado ahora, abre hoy a las ${hm(luego[0])}`;
  else { let d = (dia + 1) % 7; while (!habil(d)) d = (d + 1) % 7; t = `Cerrado ahora, abre el ${DIAS[d]} a las 9:00`; }
  const e = $('[data-estado]'); e.textContent = t + '. En feriados, confirma por WhatsApp.'; e.classList.toggle('abierto', !!ya);
}
estado(); setInterval(estado, 60000);

/* La barra toma el color de la escena mientras se ve */
new IntersectionObserver(([e]) => document.body.classList.toggle('en-escena', e.isIntersecting), { rootMargin: '-90px 0px 0px' }).observe(escena);

pintar();
poner(0, 1, false);
if (!quieto) $('.traje').animate([{ transform: 'translateX(75vw) rotate(-10deg)', easing: 'cubic-bezier(.1,.7,.3,1)' }, { transform: 'rotate(5deg)', offset: .5, easing: 'ease-in-out' }, { transform: 'rotate(-2.6deg)', offset: .7, easing: 'ease-in-out' }, { transform: 'rotate(1.1deg)', offset: .86, easing: 'ease-in-out' }, { transform: 'none' }], { duration: 1500, delay: 250, fill: 'backwards' });
