import React from 'react'
import ReactDOM from 'react-dom'
import { createRoot } from 'react-dom/client'

// === Tracking de conversiones (GA4 + Google Ads) ===
const ADS_ID = 'AW-17410208762';
// Labels de conversión de Google Ads. Crear cada acción en
// Google Ads → Objetivos → Conversiones → Nueva acción (origen: Sitio web),
// y pegar aquí el label (la parte después de "AW-17410208762/").
// Mientras estén vacíos, solo se envía el evento a GA4 (igual sirve para medir).
const ADS_CONV = {
  whatsapp_click: '',   // ej: 'AbC-D_efGhIjKl'
  form_submit: '',      // ej: 'XyZ-1_23AbCdEf'
};

// === Datos comerciales (actualizar aquí, se reflejan en todo el sitio) ===
// Precio por m² de lista vigente de los últimos lotes de Calle Rancho Soyola (NOM-247: debe respetarse).
const PRECIO_M2 = '3,300';
// Escasez. Intencionalmente SIN número de lotes ni de etapa (se venden rápido y
// cada calle tiene varias etapas): se nombra por calle.
const ULTIMOS_LOTES_TXT = 'Calle Rancho Soyola: últimos lotes';
// Nueva preventa de Calle Rancho Soyola.
const PREVENTA_SOYOLA = {
  precioM2: '3,500',
  listos: 'Lista en unos días',
};

// === Promo Buen Fin 2026 (cambiar fechas aquí) ===
// El banner, el cupón y todo texto de la promo solo se muestran entre inicio y fin
// (hora de Ciudad de México, UTC-6). Fuera de ese rango se ocultan solos.
const PROMO_BUENFIN = {
  inicio: new Date('2026-11-01T00:00:00-06:00').getTime(),
  fin: new Date('2026-11-30T23:59:59-06:00').getTime(),
  descuento: '30,000',
  formName: 'cupon-buenfin',
};
const promoBuenFinActiva = (now = Date.now()) => now >= PROMO_BUENFIN.inicio && now <= PROMO_BUENFIN.fin;
const PROMO_TERMINOS = 'Cupón Buen Fin San Andrés. Descuento de $30,000 MXN sobre el precio de lista de un lote de Calle Rancho Soyola (últimos lotes o nueva preventa) de Residencial San Andrés. Vigencia del 1 al 30 de noviembre de 2026, sujeto a disponibilidad de lotes. Para hacerlo válido, el enganche debe pagarse dentro de la vigencia. Aplica con el plan de 30% de enganche y 12 mensualidades sin intereses, o con pago de contado. Un cupón por lote. Cupón personal e intransferible: se obtiene registrándose en sanandresresidencial.com y solo es válido para la persona registrada con ese código. No acumulable con otras promociones, descuentos o negociaciones. No aplica en ventas realizadas a través de brokers o intermediarios externos. El cupón se respeta solo si a más tardar el 30 de noviembre de 2026 a las 23:59 (hora del centro de México) está pagado el enganche completo del 30% o el pago total de contado; un apartado o anticipo menor no conserva el cupón. La persona registrada debe ser titular o cotitular del contrato y declarar por escrito al firmar que no participa ningún asesor, broker o intermediario. No aplica a lotes apartados, negociados o contratados antes del 1 de noviembre de 2026. El descuento no es canjeable por dinero ni reembolsable; si el contrato se cancela, el descuento se pierde, y si el lote se cede o traspasa antes de liquidarse, el nuevo titular paga el precio sin descuento. Términos actualizados el 6 de noviembre de 2026; si un anuncio, mensaje o captura de pantalla dice algo distinto, valen estos términos. Precio de lista vigente a noviembre de 2026: $3,300 MXN por m² en últimos lotes y $3,500 MXN por m² en nueva preventa, sujeto a cambio sin previo aviso fuera de la vigencia de la promoción. No incluye gastos notariales, impuestos ni derechos de escrituración. Informes: WhatsApp 775 161 2654.';
// === Promo diciembre 2026: "Aparta con tu aguinaldo" (cambiar fechas aquí) ===
// Barra superior, guirnalda y bloque de la promo solo se muestran entre inicio y fin
// (hora de Ciudad de México, UTC-6). El 1 de enero de 2027 todo se oculta solo.
const PROMO_AGUINALDO = {
  inicio: new Date('2026-12-01T00:00:00-06:00').getTime(),
  fin: new Date('2026-12-31T23:59:59-06:00').getTime(),
  apartado: '20,000',
};
const promoAguinaldoActiva = (now = Date.now()) => now >= PROMO_AGUINALDO.inicio && now <= PROMO_AGUINALDO.fin;
const PROMO_AGUINALDO_TERMINOS = 'Promoción "Aparta con tu aguinaldo" de Residencial San Andrés. Válida para apartados realizados del 1 al 31 de diciembre de 2026 (hora del centro de México), en todos los lotes disponibles y sujeta a disponibilidad. El apartado es de $20,000 MXN y se descuenta del enganche del 30%. El resto del enganche se paga en dos partes iguales en febrero y marzo de 2027, y las 12 mensualidades sin intereses inician en abril de 2027. El precio del lote no cambia. Se firma un contrato de apartado con las fechas de pago. Si el enganche no se completa en la fecha pactada, hay una prórroga de 15 días; si aun así no se completa, el apartado se cancela, se devuelven $15,000 MXN y se retienen $5,000 MXN por gastos administrativos. No incluye gastos notariales, impuestos ni derechos de escrituración. Informes: WhatsApp 775 161 2654.';
const WA_AGUINALDO_URL = `https://wa.me/527751612654?text=${encodeURIComponent('Hola, quiero información para apartar mi terreno con mi aguinaldo 🎄')}`;

// Mensaje pre-llenado unificado para todos los links de WhatsApp.
const WA_MSG = 'Hola, me interesa un lote en San Andrés, ¿me pasan precios y planes de pago?';
const WA_URL = `https://wa.me/527751612654?text=${encodeURIComponent(WA_MSG)}`;

// Link de Google Maps del desarrollo (mismo que el de la sección de contacto).
const MAPS_URL = 'https://maps.app.goo.gl/jfZzxHNvyYm3Ubpu6';
// Navegadores internos de apps (Instagram, Facebook, TikTok): bloquean el iframe de Google Maps.
const IN_APP_BROWSER = typeof navigator !== 'undefined' &&
  /Instagram|FBAN|FBAV|FB_IAB|FB4A|FBIOS|musical_ly|TikTok|BytedanceWebview/i.test(navigator.userAgent || '');

// Dispara evento a GA4 siempre, y a Google Ads si hay label configurado.
function trackConv(name, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
  const label = ADS_CONV[name];
  if (label) window.gtag('event', 'conversion', { send_to: `${ADS_ID}/${label}`, ...params });
}
// === v2-boho-bg.jsx ===
// Boho-style background graphics: wood-grain swirls + concentric arcs
// with terracota dots behind. Floats slowly in the background.

function V2BohoBg({ variant = 'a', intensity = 1 }) {
  const speed = Math.max(0.3, 2 - intensity); // higher intensity = faster
  return (
    <div className="v2-boho-bg v2-parallax" data-speed="0.18" aria-hidden="true" style={{ transform: 'translateY(var(--py, 0px))' }}>
      <style>{`
        .v2-boho-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 0; }
        .v2-boho-bg svg { position: absolute; }
        .v2-boho-bg .ln { fill: none; stroke: var(--ink); stroke-width: 1.6; stroke-linecap: round; }
        .v2-boho-bg .dot { fill: var(--terracota); }
        .v2-boho-bg .dot-soft { fill: var(--terracota-soft); opacity: 0.7; }

        @keyframes boho-float-a { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-14px) rotate(2deg); } }
        @keyframes boho-float-b { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-10px) rotate(-2deg); } }
        @keyframes boho-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        .boho-fingerprint { animation: boho-float-a ${10 * speed}s ease-in-out infinite; transform-origin: center; }
        .boho-arcs { animation: boho-float-b ${12 * speed}s ease-in-out infinite; transform-origin: center; }
        .boho-dot-spin { animation: boho-spin ${50 * speed}s linear infinite; transform-origin: center; }

        .v2-boho-a-1 { top: 6%; left: -6%; width: 200px; opacity: .25; }
        .v2-boho-a-2 { top: 50%; right: -8%; width: 220px; opacity: .2; }
        .v2-boho-a-3 { bottom: -4%; left: 60%; width: 140px; opacity: .18; }

        .v2-boho-b-1 { top: 4%; right: -6%; width: 220px; opacity: .22; }
        .v2-boho-b-2 { bottom: -4%; left: -4%; width: 180px; opacity: .2; }
      `}</style>

      {variant === 'a' && (
        <React.Fragment>
          {/* Fingerprint cluster top-left */}
          <svg className="v2-boho-a-1" viewBox="0 0 240 200">
            <g className="boho-dot-spin" style={{ transformOrigin: '170px 80px' }}>
              <circle cx="170" cy="80" r="36" className="dot" />
            </g>
            <g className="boho-fingerprint">
              <path className="ln" d="M30 100 Q50 60 90 60 T160 90 Q175 110 160 130 T100 160 Q70 165 50 145" />
              <path className="ln" d="M40 100 Q55 70 90 70 T155 95 Q165 110 155 125 T105 150 Q80 154 60 138" />
              <path className="ln" d="M50 100 Q62 80 90 80 T150 100 Q156 110 150 120 T110 140 Q92 142 72 130" />
              <path className="ln" d="M60 102 Q70 88 92 90 T143 105 Q146 110 143 118 T115 132 Q102 132 86 124" />
              <path className="ln" d="M72 105 Q80 95 96 96 T134 108 Q136 112 134 116 T118 124 Q110 124 100 120" />
              <path className="ln" d="M85 110 Q92 105 105 106 T122 112" />
            </g>
          </svg>

          {/* Arcs cluster bottom-right */}
          <svg className="v2-boho-a-2" viewBox="0 0 280 220">
            <g style={{ transformOrigin: '50px 130px' }}>
              <circle cx="50" cy="130" r="40" className="dot-soft" />
            </g>
            <g className="boho-arcs">
              <path className="ln" d="M80 200 Q80 80 200 80 Q260 80 260 140" />
              <path className="ln" d="M95 200 Q95 95 200 95 Q245 95 245 140" />
              <path className="ln" d="M110 200 Q110 110 200 110 Q230 110 230 140" />
              <path className="ln" d="M125 200 Q125 125 200 125 Q215 125 215 140" />
              <path className="ln" d="M140 200 Q140 140 200 140" />
              <path className="ln" d="M155 200 Q155 155 195 155" />
            </g>
          </svg>

          {/* Small fingerprint bottom-left */}
          <svg className="v2-boho-a-3" viewBox="0 0 180 140">
            <g className="boho-fingerprint">
              <path className="ln" d="M20 70 Q35 40 70 40 T125 65 Q138 80 125 95 T75 115" />
              <path className="ln" d="M30 72 Q42 50 72 50 T120 72 Q128 82 120 92 T78 105" />
              <path className="ln" d="M42 75 Q52 60 75 60 T112 78 Q116 84 112 90 T82 98" />
              <path className="ln" d="M55 80 Q62 70 78 70 T102 82 Q104 86 102 90 T86 94" />
            </g>
          </svg>
        </React.Fragment>
      )}

      {variant === 'b' && (
        <React.Fragment>
          {/* Arcs top-right */}
          <svg className="v2-boho-b-1" viewBox="0 0 260 200">
            <g style={{ transformOrigin: '210px 70px' }}>
              <circle cx="210" cy="70" r="34" className="dot" />
            </g>
            <g className="boho-arcs">
              <path className="ln" d="M30 180 Q30 60 150 60 Q210 60 210 120" />
              <path className="ln" d="M45 180 Q45 75 150 75 Q195 75 195 120" />
              <path className="ln" d="M60 180 Q60 90 150 90 Q180 90 180 120" />
              <path className="ln" d="M75 180 Q75 105 150 105 Q165 105 165 120" />
              <path className="ln" d="M90 180 Q90 120 150 120" />
            </g>
          </svg>

          {/* Fingerprint bottom-left */}
          <svg className="v2-boho-b-2" viewBox="0 0 220 180">
            <g style={{ transformOrigin: '170px 60px' }}>
              <circle cx="170" cy="60" r="30" className="dot-soft" />
            </g>
            <g className="boho-fingerprint">
              <path className="ln" d="M20 90 Q40 50 80 50 T150 80 Q165 100 150 120 T90 145 Q60 148 40 130" />
              <path className="ln" d="M32 92 Q48 62 82 62 T142 88 Q152 102 142 116 T92 135 Q70 138 52 124" />
              <path className="ln" d="M44 95 Q56 75 84 75 T134 95 Q140 105 134 115 T98 128 Q82 128 64 118" />
              <path className="ln" d="M58 100 Q66 86 88 86 T125 102 Q128 108 125 114 T102 122 Q92 122 78 116" />
              <path className="ln" d="M72 105 Q78 96 92 96 T115 108" />
            </g>
          </svg>
        </React.Fragment>
      )}
    </div>
  );
}

window.V2BohoBg = V2BohoBg;

// === v2-topo-parallax.jsx ===
// Topographic / fingerprint parallax background
// Three independent SVG layers that move at different speeds on scroll.
// Each layer has a different style: contour lines, fingerprint swirls, concentric arcs.
// Mounted as a portal to <body> so overflow:hidden on sections doesn't clip the parallax.

function V2TopoParallax({ accent = '#a05a3c', primary = '#4a5a44', speed = 1 }) {
  const refs = [React.useRef(null), React.useRef(null), React.useRef(null)];
  const BASE_SPEEDS = [0.04, 0.16, 0.30];

  React.useEffect(() => {
    let raf = 0;
    const apply = () => {
      raf = 0;
      const y = window.scrollY || 0;
      refs.forEach((ref, i) => {
        if (ref.current) ref.current.style.transform = `translateY(${(-y * BASE_SPEEDS[i] * speed).toFixed(2)}px)`;
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(apply); };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [speed]);

    return typeof ReactDOM !== 'undefined' ? ReactDOM.createPortal(
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      <style>{`
        .topo-layer { position: absolute; will-change: transform; }
        @media (max-width: 720px) { .topo-layer { opacity: .5 !important; } }
      `}</style>

      {/* Layer 1 — Slow: topographic contour lines, top-left */}
      <div ref={refs[0]} className="topo-layer" style={{ top: '-5%', left: '-8%', width: '55%', opacity: .14 }}>
        <svg viewBox="0 0 700 700" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Concentric irregular contour lines */}
          {[1,2,3,4,5,6,7,8,9,10].map(n => {
            const r = n * 34;
            const cx = 350, cy = 350;
            // Slight wobble per ring using sin
            const wobble = (angle) => r + Math.sin(angle * 3 + n) * (r * 0.12) + Math.cos(angle * 5) * (r * 0.06);
            const pts = Array.from({ length: 72 }, (_, i) => {
              const a = (i / 72) * Math.PI * 2;
              const wr = wobble(a);
              return `${cx + Math.cos(a) * wr},${cy + Math.sin(a) * wr}`;
            });
            const d = `M ${pts[0]} ${pts.slice(1).map(p => 'L ' + p).join(' ')} Z`;
            return <path key={n} d={d} stroke={primary} strokeWidth={n % 3 === 0 ? 1.8 : 1} strokeOpacity={0.4 + n * 0.015} />;
          })}
        </svg>
      </div>

      {/* Layer 2 — Medium: fingerprint swirls, right side */}
      <div ref={refs[1]} className="topo-layer" style={{ top: '15%', right: '-12%', width: '52%', opacity: .12 }}>
        <svg viewBox="0 0 600 600" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Fingerprint arcs radiating from off-center point */}
          {[1,2,3,4,5,6,7,8,9,10,11,12].map(n => {
            const ox = 180, oy = 300;
            const startAngle = -0.6 + n * 0.04;
            const endAngle = Math.PI + 0.6 - n * 0.04;
            const rx = 60 + n * 28, ry = 40 + n * 22;
            const pts = Array.from({ length: 48 }, (_, i) => {
              const t = startAngle + (i / 47) * (endAngle - startAngle);
              const wobble = Math.sin(t * 4 + n * 0.7) * (n * 1.5);
              return `${ox + Math.cos(t) * (rx + wobble)},${oy + Math.sin(t) * (ry + wobble * 0.6)}`;
            });
            const d = `M ${pts[0]} ${pts.slice(1).map(p => 'L ' + p).join(' ')}`;
            return <path key={n} d={d} stroke={accent} strokeWidth={n % 4 === 0 ? 2 : 1.2} strokeOpacity={0.35 + n * 0.02} />;
          })}
        </svg>
      </div>

      {/* Layer 3 — Fast: topographic contour, bottom-center */}
      <div ref={refs[2]} className="topo-layer" style={{ bottom: '-15%', left: '25%', width: '60%', opacity: .1 }}>
        <svg viewBox="0 0 800 600" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
          {[1,2,3,4,5,6,7,8,9].map(n => {
            const cx = 400, cy = 200;
            const rx = n * 42 + 20, ry = n * 30 + 15;
            const pts = Array.from({ length: 64 }, (_, i) => {
              const a = (i / 64) * Math.PI * 2;
              const wobble = Math.sin(a * 4 + n * 1.2) * (n * 4) + Math.cos(a * 7) * (n * 2);
              return `${cx + Math.cos(a) * (rx + wobble)},${cy + Math.sin(a) * (ry + wobble * 0.5)}`;
            });
            const d = `M ${pts[0]} ${pts.slice(1).map(p => 'L ' + p).join(' ')} Z`;
            return <path key={n} d={d} stroke={primary} strokeWidth={n % 3 === 0 ? 1.6 : 0.9} strokeOpacity={0.38 + n * 0.02} />;
          })}
        </svg>
      </div>
    </div>,
    document.body
  ) : null;
}

window.V2TopoParallax = V2TopoParallax;

// === v2-gallery.jsx ===
// Gallery section for San Andrés
// Featured aerial + asymmetric photo grid + video strip + lightbox

const GALLERY_ITEMS = [
  // photos — used in grid
  { type: 'photo', src: 'gallery-img-5.webp', label: 'Vista aérea', caption: 'El fraccionamiento y su entorno verde — Tulancingo, Hidalgo', featured: true },
  { type: 'photo', src: 'gallery-img-4.webp', label: 'Áreas verdes', caption: 'Pozo de cantera y jardines en áreas comunes', portrait: true },
  { type: 'photo', src: 'gallery-img-1.webp', label: 'Jardines', caption: 'Jardines y vegetación cuidada dentro del fraccionamiento' },
  { type: 'photo', src: 'gallery-img-3.jpeg', label: 'Palmeras y farol', caption: 'El farol característico entre las palmeras' },
  { type: 'photo', src: 'gallery-img-7.webp', label: 'Calles adoquinadas', caption: 'Calles adoquinadas y mobiliario urbano' },
  { type: 'photo', src: 'gallery-img-8.webp', label: 'Sendero', caption: 'Senderos y áreas de convivencia' },
  // videos
  { type: 'video', src: 'gallery-vid-1.mp4', label: 'Recorrido 1', caption: 'Recorrido por las áreas verdes' },
  { type: 'video', src: 'gallery-vid-2.mp4', label: 'Recorrido 2', caption: 'Vista de calles y jardines' },
  { type: 'video', src: 'gallery-vid-3.mp4', label: 'Recorrido 3', caption: 'Áreas comunes del fraccionamiento' },
];

function V2Gallery({ accent = '#a05a3c', primary = '#4a5a44', serif = '"DM Serif Display", serif', sans = '"Manrope", sans-serif', italicStyle = 'italic' }) {
  const [lightbox, setLightbox] = React.useState(null); // index into GALLERY_ITEMS

  const openLightbox = (idx) => setLightbox(idx);
  const closeLightbox = () => setLightbox(null);
  const prev = () => setLightbox(i => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  const next = () => setLightbox(i => (i + 1) % GALLERY_ITEMS.length);

  React.useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const item = lightbox !== null ? GALLERY_ITEMS[lightbox] : null;

  return (
    <React.Fragment>
      <section className="v2-section v2-gallery-section" id="galeria">
        <style>{`
          /* ── GALLERY ── */
          .v2-gallery-section { padding: 0 18px !important; overflow: visible; }

          /* Section head */
          .v2-gallery-head { max-width: 720px; margin-bottom: 48px; }
          .v2-gallery-head h2 {
            font-family: ${serif}; font-weight: 400; font-size: clamp(40px, 5vw, 64px);
            line-height: 1.05; letter-spacing: -.02em; color: #2d2a26; margin: 12px 0 16px;
          }
          .v2-gallery-head h2 em { font-style: ${italicStyle}; color: ${accent}; }
          .v2-gallery-head p { font-size: 17px; color: rgba(45,42,38,.7); margin: 0; }

          /* Featured hero image */
          .v2-gallery-hero {
            position: relative; border-radius: 32px; overflow: hidden;
            aspect-ratio: 21/9; cursor: zoom-in; margin-bottom: 16px;
            box-shadow: 0 24px 80px rgba(45,42,38,.18);
          }
          .v2-gallery-hero img {
            width: 100%; height: 100%; object-fit: cover;
            transition: transform 8s cubic-bezier(.2,.8,.2,1);
          }
          .v2-gallery-hero:hover img { transform: scale(1.04); }
          .v2-gallery-hero-overlay {
            position: absolute; bottom: 0; left: 0; right: 0;
            background: linear-gradient(0deg, rgba(15,15,10,.75) 0%, transparent 100%);
            padding: 48px 40px 32px;
            display: flex; align-items: flex-end; justify-content: space-between;
            pointer-events: none;
          }
          .v2-gallery-hero-tag {
            background: rgba(255,255,255,.12); backdrop-filter: blur(8px);
            padding: 8px 18px; border-radius: 100px;
            color: rgba(255,255,255,.9); font-size: 12px; letter-spacing: .18em;
            text-transform: uppercase; font-family: ${sans};
            pointer-events: all;
          }
          .v2-gallery-hero-title {
            font-family: ${serif}; font-size: 28px; font-style: ${italicStyle};
            color: #faf6ec; font-weight: 400;
          }

          /* Photo grid */
          .v2-gallery-grid {
            display: grid;
            grid-template-columns: 1.1fr 1fr 1fr;
            grid-template-rows: 320px 260px;
            gap: 16px;
          }
          .v2-gallery-cell {
            position: relative; border-radius: 24px; overflow: hidden;
            cursor: zoom-in;
          }
          .v2-gallery-cell img {
            width: 100%; height: 100%; object-fit: cover;
            transition: transform .6s cubic-bezier(.2,.8,.2,1);
          }
          .v2-gallery-cell:hover img { transform: scale(1.07); }
          .v2-gallery-cell-0 { grid-row: 1 / 3; } /* tall left */
          .v2-gallery-cell-1 { grid-column: 2; grid-row: 1; }
          .v2-gallery-cell-2 { grid-column: 3; grid-row: 1; }
          .v2-gallery-cell-3 { grid-column: 2; grid-row: 2; }
          .v2-gallery-cell-4 { grid-column: 3; grid-row: 2; }

          .v2-gallery-cell-overlay {
            position: absolute; inset: 0;
            background: linear-gradient(0deg, rgba(15,10,5,.55) 0%, transparent 50%);
            opacity: 0; transition: opacity .3s;
            display: flex; align-items: flex-end; padding: 20px;
          }
          .v2-gallery-cell:hover .v2-gallery-cell-overlay { opacity: 1; }
          .v2-gallery-cell-label {
            font-family: ${sans}; font-size: 13px; color: #fff;
            letter-spacing: .08em; font-weight: 500;
            background: rgba(0,0,0,.3); padding: 6px 14px; border-radius: 100px;
            backdrop-filter: blur(6px);
          }

          /* Video strip */
          .v2-gallery-videos {
            margin-top: 16px; display: grid;
            grid-template-columns: repeat(3, 1fr); gap: 16px;
            padding-bottom: 80px;
          }
          .v2-gallery-video-card {
            position: relative; border-radius: 24px; overflow: hidden;
            aspect-ratio: 9/16; cursor: pointer; background: #1a1a16;
          }
          .v2-gallery-video-card video {
            width: 100%; height: 100%; object-fit: cover;
            transition: transform .6s cubic-bezier(.2,.8,.2,1);
          }
          .v2-gallery-video-card:hover video { transform: scale(1.04); }
          .v2-gallery-video-play {
            position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%);
            width: 56px; height: 56px; border-radius: 50%;
            background: rgba(255,255,255,.15); backdrop-filter: blur(8px);
            display: flex; align-items: center; justify-content: center;
            transition: all .3s; pointer-events: none;
          }
          .v2-gallery-video-card:hover .v2-gallery-video-play {
            background: ${accent}; transform: translate(-50%,-50%) scale(1.1);
          }
          .v2-gallery-video-tag {
            position: absolute; bottom: 16px; left: 16px;
            background: rgba(0,0,0,.4); backdrop-filter: blur(6px);
            padding: 6px 14px; border-radius: 100px;
            font-size: 11px; letter-spacing: .15em; text-transform: uppercase;
            color: rgba(255,255,255,.9); font-family: ${sans};
            pointer-events: none;
          }

          /* Lightbox */
          .v2-lightbox {
            position: fixed; inset: 0; z-index: 200;
            background: rgba(10,10,8,.92); backdrop-filter: blur(16px);
            display: flex; align-items: center; justify-content: center;
            animation: v2-lb-in .2s ease both;
          }
          @keyframes v2-lb-in { from { opacity: 0; } to { opacity: 1; } }
          .v2-lightbox-inner {
            position: relative; max-width: 90vw; max-height: 88vh;
            display: flex; flex-direction: column; align-items: center; gap: 16px;
          }
          .v2-lightbox-media {
            border-radius: 16px; overflow: hidden;
            max-width: 90vw; max-height: 80vh;
            box-shadow: 0 32px 100px rgba(0,0,0,.6);
          }
          .v2-lightbox-media img, .v2-lightbox-media video {
            display: block; max-width: 90vw; max-height: 80vh;
            object-fit: contain;
          }
          .v2-lightbox-caption {
            font-family: ${sans}; font-size: 13px; color: rgba(255,255,255,.65);
            letter-spacing: .06em; text-align: center;
          }
          .v2-lightbox-close {
            position: absolute; top: -20px; right: -20px;
            width: 40px; height: 40px; border-radius: 50%; border: none;
            background: rgba(255,255,255,.1); color: #fff; font-size: 18px;
            cursor: pointer; display: flex; align-items: center; justify-content: center;
            transition: background .2s; backdrop-filter: blur(6px);
          }
          .v2-lightbox-close:hover { background: ${accent}; }
          .v2-lightbox-arrow {
            position: fixed; top: 50%; transform: translateY(-50%);
            width: 48px; height: 48px; border-radius: 50%; border: none;
            background: rgba(255,255,255,.1); color: #fff; font-size: 20px;
            cursor: pointer; display: flex; align-items: center; justify-content: center;
            transition: background .2s; backdrop-filter: blur(6px); z-index: 201;
          }
          .v2-lightbox-arrow:hover { background: ${accent}; }
          .v2-lightbox-arrow-prev { left: 20px; }
          .v2-lightbox-arrow-next { right: 20px; }
          .v2-lightbox-dots {
            display: flex; gap: 8px; position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
          }
          .v2-lightbox-dot {
            width: 7px; height: 7px; border-radius: 50%; border: none; cursor: pointer;
            transition: background .2s, transform .2s;
          }
          .v2-lightbox-dot.active { transform: scale(1.4); }

          /* Responsive */
          @media (max-width: 1024px) {
            .v2-gallery-hero { aspect-ratio: 16/9; }
            .v2-gallery-grid {
              grid-template-columns: 1fr 1fr;
              grid-template-rows: 240px 240px 200px;
            }
            .v2-gallery-cell-0 { grid-row: 1; grid-column: 1 / 3; }
            .v2-gallery-cell-1 { grid-column: 1; grid-row: 2; }
            .v2-gallery-cell-2 { grid-column: 2; grid-row: 2; }
            .v2-gallery-cell-3 { grid-column: 1; grid-row: 3; }
            .v2-gallery-cell-4 { grid-column: 2; grid-row: 3; }
            .v2-gallery-videos { grid-template-columns: repeat(3, 1fr); }
            .v2-gallery-head h2 { font-size: clamp(36px, 5vw, 56px) !important; }
          }
            .v2-gallery-grid {
              grid-template-columns: 1fr 1fr;
              grid-template-rows: 220px 220px 200px;
            }
            .v2-gallery-cell-0 { grid-row: 1; grid-column: 1 / 3; }
            .v2-gallery-cell-1 { grid-column: 1; grid-row: 2; }
            .v2-gallery-cell-2 { grid-column: 2; grid-row: 2; }
            .v2-gallery-cell-3 { grid-column: 1; grid-row: 3; }
            .v2-gallery-cell-4 { grid-column: 2; grid-row: 3; }
            .v2-gallery-videos { grid-template-columns: 1fr 1fr 1fr; }
          }
          @media (max-width: 600px) {
            .v2-gallery-hero { aspect-ratio: 4/3; }
            .v2-gallery-grid {
              grid-template-columns: 1fr;
              grid-template-rows: auto;
            }
            .v2-gallery-cell { aspect-ratio: 4/3; }
            .v2-gallery-cell-0 { grid-column: 1; grid-row: auto; }
            .v2-gallery-videos { grid-template-columns: 1fr; }
            .v2-gallery-video-card { aspect-ratio: 16/9; }
          }
        `}</style>

        <div className="v2-gallery-head v2-fade">
          <span className="v2-eyebrow">Galería</span>
          <h2>Conoce <em>el lugar.</em></h2>
          <p>Recorrido visual por las áreas verdes, senderos y amenidades de Residencial San Andrés.</p>
        </div>

        {/* Featured aerial */}
        <div className="v2-gallery-hero v2-fade" onClick={() => openLightbox(0)}>
          <img src="gallery-img-5.webp" alt="Vista aérea Residencial San Andrés" />
          <div className="v2-gallery-hero-overlay">
            <span className="v2-gallery-hero-title">Vista aérea del fraccionamiento</span>
            <span className="v2-gallery-hero-tag">Tulancingo · Hgo.</span>
          </div>
        </div>

        {/* Photo grid */}
        <div className="v2-gallery-grid v2-fade">
          {[
            { src: 'gallery-img-4.webp', label: 'Pozo de cantera', idx: 1 },
            { src: 'gallery-img-1.webp', label: 'Jardines', idx: 2 },
            { src: 'gallery-img-3.jpeg', label: 'Palmeras y farol', idx: 3 },
            { src: 'gallery-img-7.webp', label: 'Calles adoquinadas', idx: 4 },
            { src: 'gallery-img-8.webp', label: 'Senderos', idx: 5 },
          ].map(({ src, label, idx }, i) => (
            <div key={i} className={`v2-gallery-cell v2-gallery-cell-${i}`} onClick={() => openLightbox(idx)}>
              <img src={src} alt={label} loading="lazy" />
              <div className="v2-gallery-cell-overlay">
                <span className="v2-gallery-cell-label">{label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Video strip */}
        <div className="v2-gallery-videos v2-fade">
          {[
            { src: 'gallery-vid-1.mp4', label: 'Recorrido · 1', idx: 6 },
            { src: 'gallery-vid-2.mp4', label: 'Recorrido · 2', idx: 7 },
            { src: 'gallery-vid-3.mp4', label: 'Recorrido · 3', idx: 8 },
          ].map(({ src, label, idx }, i) => (
            <VideoCard key={i} src={src} label={label} onClick={() => openLightbox(idx)} accent={accent} />
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && item && ReactDOM.createPortal(
        <div className="v2-lightbox" onClick={closeLightbox}>
          <div className="v2-lightbox-inner" onClick={e => e.stopPropagation()}>
            <button className="v2-lightbox-close" onClick={closeLightbox}>✕</button>
            <div className="v2-lightbox-media">
              {item.type === 'video'
                ? <video src={item.src} controls autoPlay playsInline muted style={{ borderRadius: 16 }} />
                : <img src={item.src} alt={item.label} />
              }
            </div>
            {item.caption && <div className="v2-lightbox-caption">{item.caption}</div>}
          </div>
          <button className="v2-lightbox-arrow v2-lightbox-arrow-prev" onClick={e => { e.stopPropagation(); prev(); }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M11 3L5 9l6 6"/></svg>
          </button>
          <button className="v2-lightbox-arrow v2-lightbox-arrow-next" onClick={e => { e.stopPropagation(); next(); }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M7 3l6 6-6 6"/></svg>
          </button>
          <div className="v2-lightbox-dots">
            {GALLERY_ITEMS.map((_, i) => (
              <button key={i} className={`v2-lightbox-dot${i === lightbox ? ' active' : ''}`}
                style={{ background: i === lightbox ? '#fff' : 'rgba(255,255,255,.35)' }}
                onClick={e => { e.stopPropagation(); setLightbox(i); }} />
            ))}
          </div>
        </div>,
        document.body
      )}
    </React.Fragment>
  );
}

// Hover-to-play video card
function VideoCard({ src, label, onClick, accent }) {
  const ref = React.useRef(null);
  const [playing, setPlaying] = React.useState(false);

  const onEnter = () => { if (ref.current) { ref.current.play().catch(() => {}); setPlaying(true); } };
  const onLeave = () => { if (ref.current) { ref.current.pause(); ref.current.currentTime = 0; setPlaying(false); } };

  return (
    <div className="v2-gallery-video-card" onClick={onClick} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <video ref={ref} src={src} muted playsInline preload="metadata" loop />
      <div className="v2-gallery-video-play">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="white"><polygon points="7,4 19,11 7,18"/></svg>
      </div>
      <div className="v2-gallery-video-tag">{label}</div>
    </div>
  );
}

window.V2Gallery = V2Gallery;

// === v2-plano-stylized.jsx ===
// Stylized site plan v2 — based on real planoabril2023 / soyolaplano.webp
// Real structure:
//   - Calle Rancho San Lunes (top road)
//   - Manzana XIX between San Lunes and Soyola: 2 rows of ~22 lots, 10x20m = 200 m²
//   - Calle Rancho Soyola (featured road)
//   - Manzana XVII below Soyola: 1 row of ~22 lots, 10x20m = 200 m²
// Available lots highlighted in terracota.

function V2PlanoStylized() {
  const c = {
    paper: '#faf6ec',
    sage: '#7a8b6f',
    sageDark: '#5e6f55',
    sageLight: '#a8b89c',
    cream: '#ede4d3',
    terracota: '#c97e5d',
    terracotaSoft: '#e0a487',
    ink: '#2d2a26',
    mute: 'rgba(45,42,38,.5)',
  };

  // Lot rendering. count = number of lots, available = boolean array, flagged ones get terracota.
  const Lot = ({ x, y, w, h, num, available }) => (
    <g>
      <rect
        x={x + 0.5}
        y={y + 0.5}
        width={w - 1}
        height={h - 1}
        fill={available ? c.terracotaSoft : '#ffffff'}
        stroke={available ? c.terracota : 'rgba(45,42,38,.35)'}
        strokeWidth={available ? 1.4 : 0.7}
      />
      {num != null && (
        <g transform={`translate(${x + w / 2}, ${y + h / 2})`}>
          <circle r="9" fill={available ? c.terracota : '#fff'} stroke={available ? c.terracota : 'rgba(45,42,38,.45)'} strokeWidth="0.8" />
          <text textAnchor="middle" dy="3.2" fontFamily="Manrope, sans-serif" fontSize="9" fontWeight="600" fill={available ? '#fff' : c.ink}>{num}</text>
        </g>
      )}
    </g>
  );

  const Strip = ({ x, y, count, lotW, lotH, availableSet, startNum = 1, reverse = false }) => {
    const lots = [];
    for (let i = 0; i < count; i++) {
      const num = reverse ? (startNum + count - 1 - i) : (startNum + i);
      lots.push(
        <Lot key={i} x={x + i * lotW} y={y} w={lotW} h={lotH} num={num} available={availableSet.has(num)} />
      );
    }
    return <g>{lots}</g>;
  };

  // 16 disponibles distributed across Manzana XVII (the row below Soyola)
  const availM17 = new Set([1, 2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);
  // Manzana XIX (above Soyola) — sold but show some still available for variety
  const availM19 = new Set();

  return (
    <svg viewBox="0 0 1200 540" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', background: c.paper }}>
      <defs>
        <pattern id="grain" patternUnits="userSpaceOnUse" width="6" height="6">
          <rect width="6" height="6" fill={c.paper} />
          <circle cx="1" cy="1" r="0.4" fill="rgba(45,42,38,.04)" />
        </pattern>
        <linearGradient id="greenStrip" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={c.sageLight} stopOpacity="0.4" />
          <stop offset="1" stopColor={c.sage} stopOpacity="0.25" />
        </linearGradient>
      </defs>

      <rect width="1200" height="540" fill="url(#grain)" />

      {/* Compass top-right */}
      <g transform="translate(1130, 50)" opacity="0.75">
        <circle r="20" fill="#fff" stroke={c.ink} strokeWidth="0.8" opacity="0.9" />
        <path d="M 0 -15 L -4 4 L 0 0 L 4 4 Z" fill={c.terracota} />
        <path d="M 0 15 L -3 -4 L 0 0 L 3 -4 Z" fill={c.ink} opacity="0.5" />
        <text x="0" y="-25" textAnchor="middle" fontSize="9" fill={c.ink} fontFamily="Manrope, sans-serif" letterSpacing="0.15em">N</text>
      </g>

      {/* Diagonal wrapper to mimic the original orientation */}
      <g transform="translate(40, 40) rotate(-2.5 560 230)">

        {/* CALLE RANCHO SAN LUNES (top) */}
        <g>
          <rect x="0" y="0" width="1100" height="20" fill={c.ink} />
          <line x1="0" y1="10" x2="1100" y2="10" stroke="#fff" strokeOpacity="0.4" strokeWidth="0.5" strokeDasharray="6 8" />
          <text x="50" y="14" fontFamily="DM Serif Display, serif" fontStyle="italic" fontSize="11" fill="#fff" letterSpacing="0.18em">CALLE RANCHO SAN LUNES</text>
        </g>

        {/* MANZANA XIX — 2 rows, 22 lots each, north of Soyola */}
        <Strip x={20} y={20} count={22} lotW={48} lotH={50} availableSet={availM19} startNum={1} />
        {/* row label between rows */}
        <g>
          <rect x="20" y="70" width={22 * 48} height="18" fill={c.cream} />
          <text x={20 + (22 * 48) / 2} y="83" textAnchor="middle" fontFamily="DM Serif Display, serif" fontStyle="italic" fontSize="13" fill={c.terracota} letterSpacing="0.3em">MANZANA XIX</text>
        </g>
        <Strip x={20} y={88} count={22} lotW={48} lotH={50} availableSet={availM19} startNum={23} />

        {/* CALLE RANCHO SOYOLA — featured */}
        <g>
          <rect x="0" y="148" width="1100" height="26" fill={c.ink} />
          <line x1="0" y1="161" x2="1100" y2="161" stroke={c.terracotaSoft} strokeOpacity="0.7" strokeWidth="0.8" strokeDasharray="6 8" />
          <text x="50" y="166" fontFamily="DM Serif Display, serif" fontStyle="italic" fontSize="14" fill={c.terracotaSoft} letterSpacing="0.18em">CALLE RANCHO SOYOLA</text>
          {/* featured tag on right */}
          <g transform="translate(1020, 161)">
            <rect x="-72" y="-9" width="76" height="18" rx="9" fill={c.terracota} />
            <text x="-34" y="4" textAnchor="middle" fill="#fff" fontFamily="Manrope, sans-serif" fontSize="9" fontWeight="700" letterSpacing="0.15em">EN VENTA</text>
          </g>
        </g>

        {/* MANZANA XVII — single row, 22 lots, south of Soyola — THE FEATURED ONE */}
        <Strip x={20} y={174} count={22} lotW={48} lotH={56} availableSet={availM17} startNum={1} />
        <g>
          <rect x="20" y="230" width={22 * 48} height="18" fill={c.cream} />
          <text x={20 + (22 * 48) / 2} y="243" textAnchor="middle" fontFamily="DM Serif Display, serif" fontStyle="italic" fontSize="13" fill={c.terracota} letterSpacing="0.3em">MANZANA XVII · 16 LOTES DISPONIBLES</text>
        </g>

        {/* Dimensions note */}
        <text x="1100" y="265" textAnchor="end" fontFamily="Manrope, sans-serif" fontSize="10" fill={c.mute} letterSpacing="0.05em">198.54 m</text>
        <text x="20" y="265" fontFamily="Manrope, sans-serif" fontSize="10" fill={c.mute} letterSpacing="0.05em">112.14 m</text>

      </g>

      {/* Info card bottom-right */}
      <g transform="translate(870, 430)">
        <rect x="0" y="0" width="290" height="80" rx="14" fill="#fff" stroke="rgba(45,42,38,.08)" />
        <text x="20" y="30" fontFamily="DM Serif Display, serif" fontStyle="italic" fontSize="26" fill={c.ink}>16 lotes</text>
        <text x="20" y="50" fontFamily="Manrope, sans-serif" fontSize="11" fill={c.mute} letterSpacing="0.05em">Manzana XVII · 200 m² c/u (10×20)</text>
        <line x1="20" y1="58" x2="270" y2="58" stroke={c.terracota} strokeOpacity="0.5" strokeWidth="1.2" />
        <text x="20" y="72" fontFamily="Manrope, sans-serif" fontSize="10" fill={c.terracota} letterSpacing="0.12em" fontWeight="700">CALLE RANCHO SOYOLA · EN VENTA</text>
      </g>

      {/* Legend bottom-left */}
      <g transform="translate(40, 480)" fontFamily="Manrope, sans-serif" fontSize="11" fill={c.ink}>
        <g>
          <rect x="0" y="0" width="14" height="14" fill={c.terracotaSoft} stroke={c.terracota} strokeWidth="1.4" />
          <text x="22" y="11">Disponible</text>
        </g>
        <g transform="translate(110, 0)">
          <rect x="0" y="0" width="14" height="14" fill="#fff" stroke="rgba(45,42,38,.45)" strokeWidth="0.7" />
          <text x="22" y="11">Vendido</text>
        </g>
        <g transform="translate(210, 0)">
          <rect x="0" y="0" width="14" height="14" fill={c.ink} />
          <text x="22" y="11">Vialidad</text>
        </g>
        <g transform="translate(305, 0)">
          <circle cx="7" cy="7" r="7" fill="#fff" stroke="rgba(45,42,38,.45)" strokeWidth="0.7" />
          <text x="3.5" y="10" fontSize="8" fontWeight="600" fill={c.ink}>#</text>
          <text x="22" y="11">No. de lote</text>
        </g>
      </g>
    </svg>
  );
}

window.V2PlanoStylized = V2PlanoStylized;

// === v2-natural-organic.jsx ===
// V2 — Natural-orgánico
// Cremas + terracotas suaves + sage. DM Serif Display + Manrope.
// Formas blob orgánicas, scroll-paralax sutil, mucho movimiento de elementos.

function V2NaturalOrganic({ tweaks }) {
  const t = tweaks || {};
  const heroLayout = t.heroLayout || 'split';
  const primary = t.primaryColor || '#7a8b6f';
  const accent = t.accentColor || '#c97e5d';
  const titleFont = t.titleFont || '"DM Serif Display", Georgia, serif';
  const bodyFont = t.bodyFont || '"Manrope", system-ui, sans-serif';
  const intensity = typeof t.intensity === 'number' ? t.intensity : 1;
  const italicsOff = !!t.italicsOff;
  const italicStyle = italicsOff ? 'normal' : 'italic';
  const parallaxSpeed = typeof t.parallaxSpeed === 'number' ? t.parallaxSpeed : 1;
  const showTopo = t.showTopo !== false;
  const showBoho = !!t.showBoho;
  const heroVisual = t.heroVisual || 'video';

  const [privacyOpen, setPrivacyOpen] = React.useState(false);

  // Promo Buen Fin: se re-evalúa cada 30 s para ocultarse sola al terminar la vigencia.
  const promoNow = useNow(30000);
  const promoActiva = promoBuenFinActiva(promoNow);
  const promoAguinaldo = promoAguinaldoActiva(promoNow);
  const [cuponOpen, setCuponOpen] = React.useState(false);
  React.useEffect(() => { guardarUtmSource(); }, []);
  // Link directo al cupón: sanandresresidencial.com/#cupon
  React.useEffect(() => {
    if (promoBuenFinActiva() && window.location.hash === '#cupon') setCuponOpen(true);
  }, []);

  // AUTO-CYCLE hero image over video every 5s (desktop only)
  React.useEffect(() => {
    const img = document.querySelector('.v2-hero-frame img');
    if (!img) return;
    const isMobile = window.innerWidth <= 720;
    if (isMobile) { img.classList.add('v2-img-visible'); return; }
    // start showing image, then alternate
    let showImg = true;
    img.classList.add('v2-img-visible');
    const tick = () => {
      showImg = !showImg;
      img.classList.toggle('v2-img-visible', showImg);
    };
    const id = setInterval(tick, 5000);
    return () => clearInterval(id);
  }, []);

  // INJECT GLOBAL BLOB STYLES to <head> so portal blobs get CSS
  React.useEffect(() => {
    const id = 'v2-blob-global-styles';
    if (document.getElementById(id)) return;
    const s = document.createElement('style');
    s.id = id;
    s.textContent = `
      @keyframes v2-blob-drift-1 {
        0%,100% { transform: translate(0,0) scale(1); border-radius: 60% 40% 35% 65%/55% 45% 55% 45%; }
        25%  { transform: translate(-30px,20px) scale(1.05); }
        50%  { transform: translate(20px,-25px) scale(.95); }
        75%  { transform: translate(15px,15px) scale(1.02); }
      }
      @keyframes v2-blob-drift-2 {
        0%,100% { transform: translate(0,0) scale(1); border-radius: 55% 45% 60% 40%/50% 60% 40% 50%; }
        33% { transform: translate(40px,-30px) scale(1.08); }
        66% { transform: translate(-25px,20px) scale(.92); }
      }
      @keyframes v2-blob-drift-3 {
        0%,100% { transform: translate(0,0) scale(1); }
        50% { transform: translate(-35px,-20px) scale(1.1); }
      }
      .v2-floating-blobs {
        position: fixed; inset: 0; pointer-events: none; z-index: 50; overflow: hidden;
      }
      .v2-fblob {
        position: absolute; filter: blur(60px); mix-blend-mode: multiply; will-change: transform;
      }
      .v2-fblob-1 { top: -8%; right: -6%; width: 520px; height: 520px; opacity: .5; animation: v2-blob-drift-1 28s ease-in-out infinite; }
      .v2-fblob-2 { bottom: -6%; left: -8%; width: 440px; height: 440px; opacity: .35; animation: v2-blob-drift-2 36s ease-in-out infinite; }
      .v2-fblob-3 { top: 35%; left: 40%; width: 260px; height: 260px; opacity: .22; animation: v2-blob-drift-3 22s ease-in-out infinite; }
      .v2-fblob-4 { top: 60%; right: 5%; width: 380px; height: 380px; opacity: .28; animation: v2-blob-drift-2 32s ease-in-out infinite reverse; }
      .v2-fblob-5 { top: 20%; left: 5%; width: 300px; height: 300px; opacity: .2; animation: v2-blob-drift-1 40s ease-in-out infinite reverse; }
      .v2-fblob-6 { top: 80%; left: 35%; width: 220px; height: 220px; opacity: .18; animation: v2-blob-drift-3 18s ease-in-out infinite; }
      .v2-fblob-7 { top: 48%; right: 30%; width: 180px; height: 180px; opacity: .16; animation: v2-blob-drift-1 24s ease-in-out infinite; }
      @media (prefers-reduced-motion: reduce) { .v2-fblob-1,.v2-fblob-2,.v2-fblob-3 { animation: none; } }
      @media (max-width: 720px) {
        .v2-fblob-1 { width: 220px; height: 220px; opacity: .12; }
        .v2-fblob-2 { width: 200px; height: 200px; opacity: .1; }
        .v2-fblob-3,.v2-fblob-4,.v2-fblob-5,.v2-fblob-6,.v2-fblob-7 { display: none; }
      }
    `;
    document.head.appendChild(s);
    return () => {const el = document.getElementById(id);if (el) el.remove();};
  }, []);

  // SCROLL FADE — fades each section's inner content as it leaves the top of the viewport.
  // Smooth and decoupled from initial entry animations.
  React.useEffect(() => {
    const targets = document.querySelectorAll('.v2-fade');
    if (!targets.length) return;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const vh = window.innerHeight;
      targets.forEach((el) => {
        const r = el.getBoundingClientRect();
        // Start fading when the section's bottom enters the top 40% of the viewport.
        // Fully transparent when the section's bottom passes the top of the viewport.
        // Fade kicks in only as the element scrolls UP past the top of the viewport.
        // top > 0  → element still entering / centered → fully visible (no blur)
        // top in [-h*0.6, 0] → fading out smoothly
        // top < -h*0.6 → fully blurred / hidden
        const top = r.top;
        const h = r.height || 1;
        // Use a larger fadeRange on wider screens; on tablet be gentler
        const isMobile = window.innerWidth <= 720;
        const isTablet = window.innerWidth <= 1024;
        const fadeRange = isMobile ? 0 : isTablet ? h * 0.35 : h * 0.55;
        let o = 1;
        let blur = 0;
        // Only fade elements that have scrolled past the top of the viewport
        if (top >= 0) {
          el.style.opacity = '1';
          el.style.filter = '';
          el.style.transform = '';
          return;
        }
        if (top < 0) {
          const tt = Math.min(1, -top / fadeRange);
          o = 1 - tt;
          blur = tt * 14 * intensity;
        }
        // Subtle parallax
        const py = top < 0 ? Math.max(top * 0.15 * intensity, -60 * intensity) : 0;
        el.style.opacity = String(Math.max(0, Math.min(1, o)));
        el.style.transform = `translateY(${py}px)`;
        el.style.filter = blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : '';
      });
    };
    const onScroll = () => {if (!raf) raf = requestAnimationFrame(apply);};
    // Delay first apply until after first paint so getBoundingClientRect is accurate
    requestAnimationFrame(() => {requestAnimationFrame(apply);});
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // PARALLAX — background layers move at different speeds vs scroll.
  // Uses CSS var --py so it composes with existing CSS animations (v2-blob keyframes use transform).
  React.useEffect(() => {
    const layers = document.querySelectorAll('.v2-parallax');
    const fblobs = document.querySelectorAll('.v2-floating-blobs .v2-fblob');
    const speeds = [0.08, -0.06, 0.12, -0.09, 0.07, 0.1, -0.05];
    if (!layers.length && !fblobs.length) return;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const y = window.scrollY || window.pageYOffset || 0;
      layers.forEach((el) => {
        const speed = parseFloat(el.dataset.speed || '0.2');
        const py = -y * speed * parallaxSpeed;
        el.style.setProperty('--py', py.toFixed(1) + 'px');
      });
      // Subtle scroll drift on fixed blobs
      fblobs.forEach((el, i) => {
        const speed = speeds[i % speeds.length];
        const py = y * speed * parallaxSpeed;
        el.style.marginTop = py.toFixed(1) + 'px';
      });
    };
    const onScroll = () => {if (!raf) raf = requestAnimationFrame(apply);};
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="v2-root" style={{
      '--ink': '#2d2a26',
      '--cream': '#f6f0e6',
      '--cream-2': '#ede4d3',
      '--sage': primary,
      '--sage-dark': '#5e6f55',
      '--terracota': accent,
      '--terracota-soft': '#e0a487',
      '--serif': titleFont,
      '--sans': bodyFont,
      '--italic': italicStyle,
      fontFamily: 'var(--sans)',
      color: 'var(--ink)',
      background: 'var(--cream)',
      width: '100%',
      overflow: 'hidden',
      lineHeight: 1.6
    }} data-comment-anchor="580f19d2dd-div-154-5">
      <style>{`
        .v2-root *, .v2-root *::before, .v2-root *::after { box-sizing: border-box; }

        /* FLOATING BLOBS — fixed across whole page, drift slowly */
        @keyframes v2-blob-drift-1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(-30px, 20px) scale(1.05); }
          50% { transform: translate(20px, -25px) scale(.95); }
          75% { transform: translate(15px, 15px) scale(1.02); }
        }
        @keyframes v2-blob-drift-2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(40px, -30px) scale(1.08); }
          66% { transform: translate(-25px, 20px) scale(.92); }
        }
        @keyframes v2-blob-drift-3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-35px, -20px) scale(1.1); }
        }
        .v2-floating-blobs {
          position: fixed; inset: 0; pointer-events: none; z-index: 50;
          overflow: hidden;
        }
        .v2-floating-blobs .v2-fblob {
          position: absolute; border-radius: 60% 40% 35% 65% / 55% 45% 55% 45%;
          filter: blur(40px); mix-blend-mode: multiply;
          will-change: transform;
        }
        .v2-fblob-1 {
          top: -10%; right: -5%; width: 520px; height: 520px;
          background: radial-gradient(circle, var(--terracota-soft) 0%, transparent 70%);
          opacity: .55;
          animation: v2-blob-drift-1 28s ease-in-out infinite;
        }
        .v2-fblob-2 {
          bottom: -8%; left: -8%; width: 440px; height: 440px;
          background: radial-gradient(circle, var(--sage) 0%, transparent 70%);
          opacity: .35;
          animation: v2-blob-drift-2 36s ease-in-out infinite;
        }
        .v2-fblob-3 {
          top: 35%; left: 45%; width: 260px; height: 260px;
          background: radial-gradient(circle, var(--terracota) 0%, transparent 70%);
          opacity: .22;
          animation: v2-blob-drift-3 22s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .v2-fblob-1, .v2-fblob-2, .v2-fblob-3 { animation: none; }
        }
        @media (max-width: 720px) {
          .v2-fblob-1 { width: 220px; height: 220px; opacity: .12 !important; }
          .v2-fblob-2 { width: 200px; height: 200px; opacity: .1 !important; }
          .v2-fblob-3 { display: none; }
        }

        @keyframes v2-blob { 0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; transform: translate(0, var(--py, 0px)) rotate(0deg); } 33% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; transform: translate(20px, calc(var(--py, 0px) - 15px)) rotate(15deg); } 66% { border-radius: 50% 60% 30% 60% / 30% 60% 70% 40%; transform: translate(-15px, calc(var(--py, 0px) + 20px)) rotate(-10deg); } }
        @keyframes v2-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        @keyframes v2-rise { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes v2-grow { from { transform: scale(0); } to { transform: scale(1); } }
        @keyframes v2-sway { 0%, 100% { transform: rotate(-2deg); } 50% { transform: rotate(2deg); } }
        @keyframes v2-fadein { from { opacity: 0; } to { opacity: 1; } }
        /* SCROLL FADE — sections soften as they leave the viewport */
        /* On mobile: disable blur entirely for performance + readability */
        .v2-fade { transition: opacity .15s linear, transform .15s linear, filter .15s linear; will-change: opacity, transform, filter; }
        @media (max-width: 720px) {
          .v2-fade { transition: none !important; opacity: 1 !important; filter: none !important; transform: none !important; }
        }

        /* MAPA */
        .v2-map-section { padding: 0 48px 80px; max-width: 1280px; margin: 0 auto; }
        .v2-map-card {
          position: relative; border-radius: 32px; overflow: hidden;
          background: var(--cream-2);
          aspect-ratio: 21/9;
          box-shadow: 0 20px 60px rgba(94,111,85,.15);
        }
        .v2-map-card iframe { display: block; width: 100%; height: 100%; border: 0; filter: saturate(.85) hue-rotate(-10deg); }
        .v2-map-card:has(.v2-map-static) { aspect-ratio: 1/1 !important; max-width: 640px; margin: 0 auto; }
        .v2-map-static { display: block; width: 100%; height: 100%; }
        .v2-map-static img { display: block; width: 100%; height: 100%; object-fit: cover; }
        .v2-map-cta { display: flex; justify-content: center; margin-top: 20px; }
        .v2-map-overlay {
          position: absolute; bottom: 24px; left: 24px;
          background: white; padding: 16px 20px; border-radius: 20px;
          box-shadow: 0 12px 40px rgba(0,0,0,.12);
          display: flex; align-items: center; gap: 14px; max-width: 320px;
        }
        .v2-map-overlay-ic {
          width: 40px; height: 40px; border-radius: 12px; background: var(--terracota-soft);
          display: grid; place-items: center; color: var(--terracota); flex-shrink: 0;
          font-family: var(--serif); font-size: 20px;
        }
        .v2-map-overlay small { font-size: 11px; color: rgba(45,42,38,.6); display: block; margin-bottom: 2px; letter-spacing: .05em; }
        .v2-map-overlay strong { font-family: var(--serif); font-size: 18px; color: var(--ink); font-weight: 400; }
        .v2-map-overlay strong em { font-style: italic; color: var(--terracota); }

        .v2-map-illus {
          position: relative; border-radius: 32px; overflow: hidden;
          background: var(--cream-2);
          aspect-ratio: 4/5;
          box-shadow: 0 20px 60px rgba(94,111,85,.15);
          display: flex; flex-direction: column;
        }
        .v2-map-illus img {
          display: block; width: 100%; height: 100%; object-fit: cover;
        }
        .v2-map-illus-cap {
          position: absolute; left: 24px; right: 24px; bottom: 24px;
          background: rgba(255,255,255,.92); backdrop-filter: blur(8px);
          padding: 14px 18px; border-radius: 18px;
          font-family: var(--serif); font-size: 15px; line-height: 1.4; color: var(--ink);
          box-shadow: 0 12px 40px rgba(0,0,0,.08);
        }
        .v2-map-illus-cap em { font-style: italic; color: var(--terracota); }
        .v2-map-illus-cap small {
          display: block; font-family: var(--sans); font-style: normal; font-size: 11px;
          letter-spacing: .08em; text-transform: uppercase; color: rgba(45,42,38,.55);
          margin-bottom: 4px;
        }

        @media (max-width: 880px) {
          .v2-map-grid { grid-template-columns: 1fr; }
          .v2-map-card, .v2-map-illus { aspect-ratio: 4/3; }
        }

        /* HEADER (animado, estilo V1) */
        @keyframes v2-header-in { from { opacity: 0; transform: translateY(-12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes v2-lantern-glow { 0%, 100% { filter: drop-shadow(0 0 6px rgba(201,126,93,.35)); } 50% { filter: drop-shadow(0 0 14px rgba(201,126,93,.7)); } }
        @keyframes v2-shimmer { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }

        .v2-header {
          position: absolute; top: 0; left: 0; right: 0; z-index: 10;
          padding: 26px 48px;
          display: flex; align-items: center; justify-content: space-between;
          color: var(--ink);
          animation: v2-header-in 1.1s cubic-bezier(.2,.8,.2,1) .15s both;
        }
        .v2-brand { display: flex; align-items: center; gap: 14px; }
        .v2-brand-mark {
          width: 78px; height: 78px; border-radius: 50%;
          background: rgba(255,255,255,.85); border: 1px solid rgba(201,126,93,.25);
          backdrop-filter: blur(10px);
          display: grid; place-items: center;
          padding: 10px;
          animation: v2-lantern-glow 3s ease-in-out infinite;
        }
        .v2-brand-mark img { width: 100%; height: 100%; object-fit: contain; }
        .v2-brand-text { line-height: 1.1; }
        .v2-brand-text small {
          font-family: var(--sans); font-size: 9px; letter-spacing: .25em;
          text-transform: uppercase; color: rgba(45,42,38,.55); display: block; margin-bottom: 2px;
        }
        .v2-brand-text strong {
          font-family: var(--serif); font-size: 22px; font-weight: 400; color: var(--ink);
        }
        .v2-brand-text strong em { font-style: italic; color: var(--terracota); }

        .v2-nav { display: flex; gap: 6px; align-items: center; }
        .v2-nav a {
          font-size: 13px; color: var(--ink); text-decoration: none;
          padding: 10px 16px; border-radius: 100px; transition: all .3s;
          letter-spacing: .02em;
        }
        .v2-nav a:hover { background: rgba(122,139,111,.12); }
        .v2-nav-cta {
          background: var(--terracota) !important; color: white !important;
          display: inline-flex; align-items: center; gap: 6px;
          box-shadow: 0 8px 24px rgba(201,126,93,.35);
        }
        .v2-nav-cta:hover { background: #b66a4a !important; transform: translateY(-1px); }

        .v2-scroll {
          display: none;
        }
          display: flex; flex-direction: column; align-items: center; gap: 12px; z-index: 3;
          animation: v2-shimmer 2.5s ease-in-out infinite;
        }
        .v2-scroll-line { width: 1px; height: 36px; background: linear-gradient(180deg, var(--terracota), transparent); }

        /* HERO */
        .v2-hero {
          position: relative; padding: 24px 48px 60px;
          ${heroLayout === 'split' ? 'display: grid; grid-template-columns: 1.1fr 1fr; gap: 48px; align-items: center;' : 'text-align: center;'}
          max-width: 1280px; margin: 0 auto;
        }
        .v2-blob {
          position: absolute; pointer-events: none;
          animation: v2-blob 20s ease-in-out infinite;
        }
        .v2-blob-1 { top: -120px; right: -100px; width: 460px; height: 460px; background: radial-gradient(circle, var(--terracota-soft) 0%, transparent 70%); opacity: .5; }
        .v2-blob-2 { bottom: -60px; left: -80px; width: 380px; height: 380px; background: radial-gradient(circle, var(--sage) 0%, transparent 70%); opacity: .25; animation-delay: -7s; }
        .v2-blob-3 { top: 30%; left: 40%; width: 200px; height: 200px; background: radial-gradient(circle, var(--terracota) 0%, transparent 70%); opacity: .15; animation-delay: -14s; }

        .v2-hero-content { position: relative; z-index: 2; ${heroLayout === 'center' ? 'max-width: 720px; margin: 0 auto;' : ''} animation: v2-rise 1s cubic-bezier(.2,.8,.2,1) backwards; }
        .v2-eyebrow {
          display: inline-flex; align-items: center; gap: 10px;
          background: var(--cream-2); color: var(--sage-dark);
          padding: 8px 16px; border-radius: 100px;
          font-size: 12px; letter-spacing: .08em; font-weight: 500;
          margin-bottom: 28px;
        }
        .v2-eyebrow::before {
          content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--terracota);
          animation: v2-fadein 1s ease-in-out infinite alternate;
        }
        .v2-hero h1 {
          font-family: var(--serif); font-weight: 400;
          font-size: clamp(56px, 8vw, 104px); line-height: 1; letter-spacing: -.025em;
          margin: 0 0 24px; color: var(--ink);
        }
        .v2-hero h1 em {
          font-style: italic; color: var(--terracota); position: relative;
        }
        .v2-hero h1 .v2-underline {
          display: inline-block; position: relative; padding-bottom: 4px;
        }
        .v2-hero h1 .v2-underline::after {
          content: ''; position: absolute; left: 0; right: 0; bottom: 8px; height: 12px;
          background: var(--terracota-soft); opacity: .4; z-index: -1; border-radius: 6px;
          transform-origin: left; animation: v2-grow 1.4s cubic-bezier(.2,.8,.2,1) .8s both;
        }
        .v2-hero p.sub { font-size: 18px; line-height: 1.6; color: rgba(45,42,38,.75); max-width: 480px; margin: 0 0 36px; ${heroLayout === 'center' ? 'margin-left: auto; margin-right: auto;' : ''} animation: v2-rise 1s cubic-bezier(.2,.8,.2,1) .15s backwards; }

        .v2-hero-ctas { display: flex; gap: 14px; flex-wrap: wrap; ${heroLayout === 'center' ? 'justify-content: center;' : ''} animation: v2-rise 1s cubic-bezier(.2,.8,.2,1) .3s backwards; }
        .v2-btn {
          font-size: 14px; font-weight: 600; padding: 16px 28px;
          border-radius: 100px; border: none; cursor: pointer; text-decoration: none;
          display: inline-flex; align-items: center; gap: 8px;
          transition: all .3s cubic-bezier(.2,.8,.2,1);
          font-family: var(--sans);
        }
        .v2-btn-primary { background: var(--terracota); color: white; }
        .v2-btn-primary:hover { background: #b66a4a; transform: translateY(-2px); box-shadow: 0 16px 40px rgba(201,126,93,.35); }
        .v2-btn-ghost { background: transparent; color: var(--ink); border: 1.5px solid rgba(45,42,38,.2); }
        .v2-btn-ghost:hover { border-color: var(--ink); background: rgba(45,42,38,.04); }

        /* HERO: precio + oferta */
        .v2-hero-price {
          display: flex; flex-direction: column; gap: 4px;
          margin: 0 0 24px; ${heroLayout === 'center' ? 'align-items: center; text-align: center;' : ''}
          animation: v2-rise 1s cubic-bezier(.2,.8,.2,1) .2s backwards;
        }
        .v2-hero-price strong {
          font-family: var(--serif); font-size: 26px; line-height: 1.2;
          color: var(--terracota); font-weight: 600;
        }
        .v2-hero-price-m2 { font-size: 17px; color: rgba(45,42,38,.65); font-family: var(--sans); font-weight: 600; }
        .v2-hero-price-plan { font-size: 15px; font-weight: 700; color: var(--sage-dark); }
        .v2-hero-price-fine { font-size: 11px; color: rgba(45,42,38,.5); line-height: 1.4; max-width: 440px; }

        /* Sello de confianza legal */
        .v2-trust-badge {
          display: inline-flex; align-items: center; gap: 8px;
          margin-top: 16px; padding: 9px 16px; border-radius: 100px;
          background: rgba(94,111,85,.1); border: 1px solid rgba(94,111,85,.25);
          font-size: 13px; font-weight: 600; color: var(--sage-dark);
        }
        .v2-trust-badge span { color: var(--terracota); font-weight: 700; }

        /* TESTIMONIOS */
        .v2-testimonials { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
        .v2-testimonial-card {
          margin: 0; padding: 28px; border-radius: 24px;
          background: rgba(255,255,255,.7); border: 1px solid rgba(122,139,111,.15);
          display: flex; flex-direction: column; gap: 18px;
        }
        .v2-testimonial-card blockquote {
          margin: 0; font-family: var(--serif); font-style: italic;
          font-size: 16px; line-height: 1.6; color: rgba(45,42,38,.8);
        }
        .v2-testimonial-stars { color: var(--terracota); font-size: 15px; letter-spacing: 3px; }
        .v2-testimonial-card figcaption { display: flex; align-items: center; gap: 12px; margin-top: auto; font-size: 12px; color: rgba(45,42,38,.55); }
        .v2-testimonial-card figcaption img { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; }
        .v2-testimonial-avatar {
          width: 44px; height: 44px; border-radius: 50%; flex-shrink: 0;
          background: var(--sage-dark); color: var(--cream);
          display: inline-flex; align-items: center; justify-content: center;
          font-family: var(--serif); font-size: 18px;
        }
        .v2-testimonial-card figcaption strong { font-size: 14px; color: var(--ink); }
        @media (max-width: 980px) {
          .v2-testimonials { grid-template-columns: 1fr; gap: 14px; }
        }

        .v2-hero-pills { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 36px; ${heroLayout === 'center' ? 'justify-content: center;' : ''} }
        .v2-pill {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(255,255,255,.7); backdrop-filter: blur(8px);
          padding: 8px 16px; border-radius: 100px;
          font-size: 12px; color: var(--sage-dark);
          border: 1px solid rgba(122,139,111,.15);
        }
        .v2-pill-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--sage); }

        /* HERO video panel (split right side) */
        .v2-hero-visual {
          position: relative; aspect-ratio: 4/5; ${heroLayout === 'center' ? 'display: none;' : ''}
          animation: v2-rise 1.2s cubic-bezier(.2,.8,.2,1) .2s backwards;
        }
        .v2-hero-frame {
          position: absolute; inset: 0;
          border-radius: 200px 200px 24px 24px;
          overflow: hidden;
          box-shadow: 0 30px 80px rgba(94,111,85,.25);
        }
        .v2-hero-frame video {
          position: absolute; inset: 0;
          width: 100%; height: 100%; object-fit: cover; z-index: 1;
        }
        .v2-hero-frame img {
          position: absolute; inset: 0;
          width: 100%; height: 100%; object-fit: cover;
          z-index: 2; opacity: 0;
          transition: opacity 1.2s cubic-bezier(.4,0,.2,1);
        }
        .v2-hero-frame img.v2-img-visible { opacity: 1; }
        .v2-hero-frame::after {
          content: '';
          position: absolute; inset: 0; z-index: 3;
          background: linear-gradient(135deg, rgba(74,90,68,.2) 0%, transparent 55%);
          border-radius: inherit; pointer-events: none;
        }
        .v2-hero-card-floating {
          position: absolute; bottom: 16px; left: -30px;
          z-index: 5;
          background: white; border-radius: 24px; padding: 20px 24px;
          box-shadow: 0 20px 60px rgba(0,0,0,.12);
          display: flex; align-items: center; gap: 14px;
          animation: v2-float 4s ease-in-out infinite;
        }
        .v2-hero-card-icon {
          width: 44px; height: 44px; border-radius: 14px; background: var(--terracota-soft);
          display: grid; place-items: center; color: var(--terracota); font-family: var(--serif); font-size: 22px;
        }
        .v2-hero-card-text strong { display: block; font-family: var(--serif); font-size: 24px; color: var(--ink); line-height: 1; }
        .v2-hero-card-text small { font-size: 11px; color: rgba(45,42,38,.6); letter-spacing: .05em; }
        .v2-hero-badge-floating {
          position: absolute; bottom: 24px; right: 20px;
          background: var(--terracota); color: white; padding: 10px 18px;
          z-index: 5;
          border-radius: 100px; font-size: 12px; font-weight: 600;
          box-shadow: 0 8px 24px rgba(201,126,93,.4);
          animation: v2-sway 5s ease-in-out infinite;
          z-index: 4;
        }

        /* RESPONSIVE — tablet & móvil */
        @media (max-width: 1024px) {
          .v2-section { padding: 56px 32px; }
          .v2-hero { padding: 16px 32px 48px; ${heroLayout === 'split' ? 'grid-template-columns: 1fr 1fr; gap: 32px;' : ''} }
          .v2-hero h1 { font-size: clamp(40px, 5.5vw, 72px) !important; }
          .v2-hero-visual { aspect-ratio: 1/1 !important; }
          .v2-header { padding: 18px 32px; }
          .v2-nav { gap: 2px; }
          .v2-nav a { padding: 8px 10px; font-size: 12px; }
          .v2-nav-cta { padding: 10px 14px !important; font-size: 12px !important; }
          .v2-brand-mark { width: 54px; height: 54px; padding: 7px; }
          .v2-brand-text strong { font-size: 18px; }
          .v2-amenities-grid { grid-template-columns: repeat(2, 1fr); }
          .v2-lots-stats { grid-template-columns: repeat(2, 1fr); }
          .v2-lots-card { padding: 48px 40px !important; }
          .v2-plan-cta { display: flex; justify-content: center; margin-top: 40px; }
          .v2-plan-cta .v2-btn { width: auto !important; }
          .v2-contact-grid { grid-template-columns: 1fr; gap: 40px; }
          .v2-plan-legend { grid-template-columns: repeat(2, 1fr); }
          .v2-map-section { padding: 0 32px 60px; }
          .v2-map-card { aspect-ratio: 16/10; }
        }
        @media (max-width: 720px) {
          .v2-header { padding: 14px 16px; flex-wrap: nowrap; gap: 8px; }
          .v2-nav { display: none; }
          .v2-nav-cta { display: inline-flex !important; }
          .v2-header .v2-nav { display: flex; gap: 4px; }
          .v2-header .v2-nav a:not(.v2-nav-cta) { display: none; }
          .v2-nav-cta { font-size: 12px !important; padding: 9px 14px !important; }
          .v2-brand { gap: 10px; }
          .v2-brand-mark { width: 48px; height: 48px; padding: 6px; }
          .v2-brand-text strong { font-size: 16px; }
          .v2-brand-text small { font-size: 8px; letter-spacing: .18em; }
          /* Hide BG decorations on small screens */
          .v2-boho-bg { display: none; }
          .v2-blob { opacity: .2 !important; }
          .v2-section { padding: 48px 18px !important; }
          .v2-hero { padding: 16px 18px 36px; grid-template-columns: 1fr !important; gap: 24px !important; }
          .v2-hero-visual { display: block !important; aspect-ratio: 4/5 !important; max-height: 420px; }
          .v2-hero-frame { border-radius: 120px 120px 20px 20px; }
          .v2-hero h1 { font-size: clamp(38px, 10vw, 56px) !important; }
          .v2-hero p.sub { font-size: 15px; }
          .v2-hero-ctas { flex-direction: column; align-items: stretch; }
          .v2-hero-ctas .v2-btn { text-align: center; justify-content: center; }
          .v2-hero-price strong { font-size: 22px; }
          .v2-hero-price-m2 { font-size: 14px; }
          .v2-hero-price-plan { font-size: 14px; }
          .v2-trust-badge { font-size: 12px; padding: 8px 14px; }
          .v2-hero-card-floating { display: none; }
          .v2-hero-badge-floating { bottom: 16px; right: 14px; padding: 8px 14px; font-size: 11px; }
          .v2-hero-pills { gap: 8px; }
          /* AMENIDADES: forzar 1 columna en móvil, sin overflow */
          .v2-amenities-grid { grid-template-columns: 1fr !important; gap: 12px !important; overflow: hidden; }
          .v2-amenity-card { padding: 20px 16px; border-radius: 18px; width: 100% !important; box-sizing: border-box; }

          /* LOTES: stats en 2 col sin overflow */
          .v2-lots-card { padding: 28px 16px !important; border-radius: 24px !important; overflow: hidden; }
          .v2-lots-stats { grid-template-columns: 1fr 1fr !important; gap: 10px !important; margin: 24px 0 32px !important; }
          .v2-lots-stat { padding: 14px 12px !important; border-radius: 16px !important; overflow: hidden; }
          /* Nunca partir el número (antes word-break: break-all partía "$3,300" en "$3,30 / 0"). */
          .v2-lots-stat strong { font-size: 36px !important; line-height: 1 !important; white-space: nowrap; word-break: normal; }
          /* Precios ($3,300 m²): la letra se ajusta al ancho de la tarjeta (2 columnas, 320–414 px) */
          .v2-lots-stat--precio strong { font-size: clamp(20px, calc(13.5vw - 23px), 36px) !important; }
          .v2-lots-stat--precio strong sup { font-size: .42em; }
          .v2-lots-stat small { font-size: 10px !important; margin-top: 6px !important; }

          /* CONTACTO: layout limpio sin overflow */
          .v2-contact-blob { display: none !important; }
          #contacto.v2-section { padding: 24px 18px 48px !important; overflow: hidden; }
          .v2-contact-grid { grid-template-columns: 1fr !important; gap: 24px !important; padding: 0 !important; }
          .v2-contact-list { margin-top: 12px !important; gap: 12px !important; padding: 0 !important; list-style: none; }
          .v2-contact-list li { padding: 16px !important; border-radius: 16px !important; word-break: break-word; overflow-wrap: anywhere; }
          .v2-form { padding: 24px 16px !important; border-radius: 20px !important; box-sizing: border-box; max-width: 100%; }
          .v2-form h3 { font-size: 22px !important; margin-bottom: 18px !important; }
          .v2-section-head { margin-bottom: 32px; }
          .v2-section-head h2 { font-size: clamp(30px, 7.5vw, 44px) !important; margin: 8px 0 12px !important; }
          .v2-marquee-item { font-size: 15px; }
          .v2-map-section { padding: 0 18px 48px; }
          .v2-map-card { aspect-ratio: 4/3; border-radius: 20px !important; }
          .v2-map-overlay { display: none; }
          .v2-contact-grid { grid-template-columns: 1fr !important; gap: 28px; }
          .v2-contact-list { margin-top: 16px !important; }
          .v2-form { padding: 28px 20px !important; border-radius: 24px !important; }
          .v2-plan-legend { grid-template-columns: 1fr 1fr; }
          .v2-footer { padding: 40px 18px !important; border-radius: 28px 28px 0 0 !important; }
          .v2-footer-name { font-size: 22px !important; }
          /* Topo: static on mobile (no parallax), subtle */
          .topo-layer { transform: none !important; }
          .topo-layer > div:nth-child(1) { opacity: .09 !important; }
          .topo-layer > div:nth-child(2) { opacity: .07 !important; }
          .topo-layer > div:nth-child(3) { opacity: .06 !important; }
          /* Mobile: hide video, show image immediately + Ken Burns */
          .v2-hero-frame video { display: none !important; }
          .v2-hero-frame img {
            opacity: 1 !important; transition: none !important;
            animation: v2-ken-burns 16s ease-in-out infinite alternate;
            transform-origin: 68% 62%;
          }
          @keyframes v2-ken-burns {
            0%   { transform: scale(1);    }
            50%  { transform: scale(1.07); }
            100% { transform: scale(1.05); }
          }
          /* Blobs: more visible on mobile */
          .v2-fblob-1 { opacity: .28 !important; }
          .v2-fblob-2 { opacity: .22 !important; }
          .v2-fblob-3, .v2-fblob-4, .v2-fblob-5, .v2-fblob-6, .v2-fblob-7 { opacity: .10 !important; }
        }

        /* MARQUEE */
        @keyframes v2-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .v2-marquee { background: var(--sage-dark); color: var(--cream); padding: 18px 0; overflow: hidden; }
        .v2-marquee-track { display: flex; gap: 48px; animation: v2-marquee 40s linear infinite; white-space: nowrap; width: max-content; }
        .v2-marquee-item { font-family: var(--serif); font-size: 22px; font-style: italic; display: inline-flex; align-items: center; gap: 48px; }
        .v2-marquee-item::after { content: '✦'; color: var(--terracota-soft); }

        /* Topo lines: keep behind ALL content */
        .topo-layer { z-index: 0 !important; }
        .v2-root { scroll-snap-type: y proximity; }
        .v2-hero, .v2-section, .v2-map-section, footer { scroll-snap-align: start; scroll-snap-stop: normal; }

        /* SECTIONS */
        .v2-section { padding: 72px 48px; max-width: 1280px; margin: 0 auto; position: relative; overflow: hidden; }
        .v2-section > .v2-fade, .v2-section > .v2-section-head, .v2-section > div { position: relative; z-index: 1; }
        .v2-section-head { max-width: 720px; margin-bottom: 60px; }
        .v2-section-head h2 {
          font-family: var(--serif); font-weight: 400; font-size: clamp(40px, 5.5vw, 72px);
          line-height: 1.05; letter-spacing: -.02em; color: var(--ink); margin: 16px 0 16px;
        }
        .v2-section-head h2 em { color: var(--terracota); font-style: italic; }
        .v2-section-head p { font-size: 17px; color: rgba(45,42,38,.7); margin: 0; }

        /* AMENIDADES */
        .v2-amenities-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .v2-amenity-card {
          background: white; padding: 32px 28px; border-radius: 28px;
          transition: all .4s cubic-bezier(.2,.8,.2,1);
          border: 1px solid rgba(122,139,111,.1);
        }
        .v2-amenity-card:nth-child(3n+2) { background: var(--cream-2); }
        .v2-amenity-card:nth-child(3n+3) { background: var(--terracota-soft); }
        .v2-amenity-card:nth-child(3n+3) .v2-amenity-icon { background: var(--terracota); color: white; }
        .v2-amenity-card:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(0,0,0,.08); }
        .v2-amenity-icon {
          width: 56px; height: 56px; border-radius: 18px; background: var(--cream-2);
          display: grid; place-items: center; color: var(--sage-dark);
          margin-bottom: 24px; transition: transform .4s; font-family: var(--serif); font-size: 26px;
        }
        .v2-amenity-card:hover .v2-amenity-icon { transform: rotate(-8deg) scale(1.05); }
        .v2-amenity-card h3 { font-family: var(--serif); font-size: 22px; font-weight: 400; color: var(--ink); margin: 0 0 8px; line-height: 1.2; }
        .v2-amenity-card p { font-size: 13px; line-height: 1.55; color: rgba(45,42,38,.7); margin: 0; }

        /* LOTES */
        .v2-lots-card {
          background: var(--sage-dark); color: var(--cream);
          border-radius: 40px; padding: 80px 64px; position: relative; overflow: hidden;
          margin: 0 auto;
        }
        .v2-lots-card::before {
          content: ''; position: absolute; top: -100px; right: -100px;
          width: 360px; height: 360px; border-radius: 50%;
          background: radial-gradient(circle, var(--terracota) 0%, transparent 70%);
          opacity: .4; animation: v2-blob 25s ease-in-out infinite;
        }
        .v2-lots-card .v2-eyebrow { background: rgba(255,255,255,.1); color: var(--terracota-soft); }
        .v2-lots-card .v2-eyebrow::before { background: var(--terracota-soft); }
        .v2-lots-card h2 { color: var(--cream); }
        .v2-lots-card h2 em { color: var(--terracota-soft); }
        .v2-lots-card .v2-section-head p { color: rgba(246,240,230,.75); }
        .v2-lots-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin: 48px 0 56px; position: relative; z-index: 1; }
        .v2-lots-stat {
          background: rgba(255,255,255,.06); border-radius: 24px; padding: 28px;
          backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,.08);
        }
        .v2-lots-stat strong { display: block; font-family: var(--serif); font-size: 56px; color: var(--terracota-soft); line-height: 1; font-weight: 400; }
        .v2-lots-stat strong sup { font-size: 18px; vertical-align: top; margin-left: 2px; }
        .v2-lots-stat--precio strong { white-space: nowrap; }
        @media (max-width: 360px) {
          /* Pantallas muy angostas: 155/200 m² un poco más chicos para no tocar el borde */
          .v2-lots-stat:not(.v2-lots-stat--precio) strong { font-size: 32px !important; }
        }
        .v2-lots-stat small { font-size: 12px; color: rgba(246,240,230,.7); display: block; margin-top: 12px; line-height: 1.4; }

        /* Plano lightbox */
        .v2-plano-lb { position:fixed;inset:0;z-index:300;background:rgba(10,10,8,.94);backdrop-filter:blur(16px);display:flex;align-items:center;justify-content:center;animation:v2-lb-in .2s ease both; }
        .v2-plano-lb img { max-width:94vw;max-height:90vh;border-radius:12px;box-shadow:0 32px 100px rgba(0,0,0,.6);object-fit:contain; }
        .v2-plano-lb-close { position:absolute;top:20px;right:20px;width:44px;height:44px;border-radius:50%;border:none;background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);transition:background .2s; }
        .v2-plano-lb-close:hover { background:var(--terracota); }
        .v2-plan-wrap { cursor:zoom-in; }
        .v2-plan-wrap:hover .v2-plan-card img { filter:grayscale(1) contrast(1.25) brightness(1.04); }
        @media (max-width:720px) {
          .v2-plan-wrap { padding:10px; border-radius:20px; }
          .v2-plan-card-label { font-size:13px !important; padding:7px 12px !important; }
          .v2-plan-tag { font-size:9px !important; padding:6px 10px !important; }
        }
        .v2-plan-wrap {
          position: relative; z-index: 1;
          background: linear-gradient(180deg, var(--cream) 0%, #fff 100%);
          border-radius: 32px; padding: 16px;
          box-shadow: 0 30px 80px rgba(0,0,0,.35), 0 0 0 1px rgba(224,164,135,.25);
        }
        .v2-plan-card {
          position: relative; border-radius: 20px; overflow: hidden;
          background: #fff;
        }
        .v2-plan-card img {
          display: block; width: 100%; height: auto;
          filter: grayscale(1) contrast(1.15) brightness(1.02);
        }
        .v2-plan-card-label {
          position: absolute; top: 18px; left: 18px;
          background: rgba(255,255,255,.95); backdrop-filter: blur(6px);
          padding: 10px 18px; border-radius: 100px;
          font-family: var(--serif); font-size: 16px;
          color: var(--sage-dark);
          box-shadow: 0 8px 24px rgba(0,0,0,.08);
          z-index: 2;
        }
        .v2-plan-card-label em { color: var(--terracota); font-style: italic; }
        .v2-plan-tag {
          position: absolute; top: 18px; right: 18px;
          background: var(--terracota); color: white;
          padding: 8px 16px; border-radius: 100px;
          font-size: 11px; letter-spacing: .15em; text-transform: uppercase; font-weight: 600;
          box-shadow: 0 8px 24px rgba(201,126,93,.4);
          z-index: 2;
        }
        .v2-plan-legend {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;
          margin-top: 16px; padding: 16px 8px 8px;
        }
        .v2-plan-legend-item {
          display: flex; align-items: center; gap: 10px;
          font-size: 12px; color: rgba(45,42,38,.75);
        }
        .v2-plan-legend-dot {
          width: 14px; height: 14px; border-radius: 4px; flex-shrink: 0;
          border: 1.5px solid currentColor;
        }

        /* CONTACTO */
        #contacto.v2-section { padding-top: 24px !important; padding-bottom: 56px !important; }
        #contacto .v2-section-head { margin-bottom: 32px; }
        .v2-contact-grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: 60px; align-items: start; }
        .v2-contact-blob {
          position: absolute !important; top: -120px; right: -150px; width: 360px; height: 360px;
          background: var(--terracota-soft); border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
          opacity: .2; animation: v2-blob 22s ease-in-out infinite;
          z-index: 0; pointer-events: none; filter: blur(50px);
        }
        .v2-contact-list { list-style: none; padding: 0; margin: 32px 0 0; display: flex; flex-direction: column; gap: 16px; position: relative; z-index: 1; }
        .v2-contact-list li {
          background: white; border-radius: 20px; padding: 20px 24px;
          display: flex; align-items: center; gap: 18px;
          border: 1px solid rgba(122,139,111,.1); transition: all .3s;
        }
        .v2-contact-list li:hover { transform: translateX(6px); border-color: var(--sage); }
        .v2-contact-list .ic {
          width: 44px; height: 44px; border-radius: 14px; background: var(--cream-2);
          display: grid; place-items: center; color: var(--sage-dark); flex-shrink: 0;
        }
        .v2-contact-list small { font-size: 11px; color: rgba(45,42,38,.55); display: block; margin-bottom: 2px; }
        .v2-contact-list a, .v2-contact-list span.val { color: var(--ink); font-weight: 600; text-decoration: none; font-size: 16px; }

        .v2-form {
          background: white; border-radius: 32px; padding: 40px; position: relative; z-index: 1;
          box-shadow: 0 20px 60px rgba(0,0,0,.06);
        }
        .v2-form h3 { font-family: var(--serif); font-size: 28px; font-weight: 400; color: var(--ink); margin: 0 0 24px; }
        .v2-form h3 em { color: var(--terracota); font-style: italic; }
        .v2-field { margin-bottom: 16px; }
        .v2-field label { display: block; font-size: 12px; color: rgba(45,42,38,.65); margin-bottom: 6px; font-weight: 500; }
        .v2-field input, .v2-field textarea {
          width: 100%; border: 1.5px solid rgba(122,139,111,.2); border-radius: 14px;
          background: var(--cream); padding: 14px 16px; font-family: var(--sans); font-size: 15px;
          color: var(--ink); transition: all .25s;
        }
        .v2-field input:focus, .v2-field textarea:focus { outline: none; border-color: var(--terracota); background: white; }
        .v2-form-btn { width: 100%; justify-content: center; margin-top: 8px; }

        /* WHATSAPP FLOTANTE */
        .v2-wa-fab {
          position: fixed; bottom: 28px; right: 28px; z-index: 9999;
          width: 60px; height: 60px; border-radius: 50%;
          background: #25D366; color: white;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 8px 32px rgba(37,211,102,.45);
          cursor: pointer; text-decoration: none;
          transition: transform .2s, box-shadow .2s;
        }
        .v2-wa-fab:hover { transform: scale(1.1); box-shadow: 0 12px 40px rgba(37,211,102,.6); }
        .v2-wa-fab svg { width: 32px; height: 32px; }
        .v2-wa-fab-label {
          position: absolute; right: 70px;
          background: white; color: #111; font-size: 13px; font-weight: 600;
          padding: 8px 14px; border-radius: 100px;
          box-shadow: 0 4px 16px rgba(0,0,0,.12);
          white-space: nowrap; opacity: 0;
          transform: translateX(8px);
          transition: opacity .2s, transform .2s;
          pointer-events: none;
        }
        .v2-wa-fab:hover .v2-wa-fab-label { opacity: 1; transform: translateX(0); }
        @media (max-width: 640px) {
          /* Móvil: FAB se convierte en barra inferior fija con etiqueta visible */
          .v2-wa-fab {
            bottom: 0; right: 0; left: 0;
            width: auto; height: auto; border-radius: 0;
            padding: 14px 18px calc(14px + env(safe-area-inset-bottom));
            gap: 10px; flex-direction: row-reverse;
            box-shadow: 0 -4px 24px rgba(0,0,0,.18);
          }
          .v2-wa-fab:hover { transform: none; }
          .v2-wa-fab svg { width: 24px; height: 24px; flex-shrink: 0; }
          .v2-wa-fab-label {
            position: static; opacity: 1; transform: none;
            background: transparent; color: white; box-shadow: none;
            padding: 0; font-size: 15px; font-weight: 700;
          }
          /* Deja espacio para la barra fija al final de la página */
          .v2-footer { padding-bottom: calc(60px + env(safe-area-inset-bottom)) !important; }
        }

        /* FOOTER */
        .v2-footer {
          background: var(--sage-dark); color: rgba(246,240,230,.7);
          padding: 48px; text-align: center; font-size: 13px;
          border-radius: 40px 40px 0 0; margin-top: 80px;
        }
        .v2-footer-name { font-family: var(--serif); font-size: 32px; color: var(--cream); margin-bottom: 8px; }
        .v2-footer-name em { color: var(--terracota-soft); font-style: italic; }
        .v2-footer-social { display: flex; gap: 16px; justify-content: center; margin: 20px 0 8px; }
        .v2-footer-social a {
          width: 44px; height: 44px; border-radius: 50%;
          background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.15);
          display: grid; place-items: center; color: var(--cream);
          transition: all .3s; text-decoration: none;
        }
        .v2-footer-social a:hover { background: var(--terracota); border-color: var(--terracota); transform: translateY(-3px); }
        .v2-footer-social svg { width: 20px; height: 20px; fill: currentColor; }
        .v2-footer-link { background: none; border: none; cursor: pointer; padding: 0; font: inherit; color: var(--cream); opacity: .75; text-decoration: underline; text-underline-offset: 3px; }
        .v2-footer-link:hover { opacity: 1; color: var(--terracota-soft); }

        /* CONSENT checkbox */
        .v2-consent { display: flex; align-items: flex-start; gap: 10px; margin: 4px 0 14px; font-size: 13px; line-height: 1.5; color: var(--ink); }
        .v2-consent input[type="checkbox"] { margin-top: 2px; width: 18px; height: 18px; flex-shrink: 0; accent-color: var(--terracota); cursor: pointer; }
        .v2-link-btn { background: none; border: none; padding: 0; font: inherit; color: var(--terracota); text-decoration: underline; text-underline-offset: 2px; cursor: pointer; }
        .v2-link-btn:hover { color: var(--sage-dark); }

        /* PRIVACY modal */
        .v2-privacy-overlay { position: fixed; inset: 0; z-index: 1000; background: rgba(45,42,38,.55); backdrop-filter: blur(4px); display: grid; place-items: center; padding: 20px; animation: v2-fade-in .2s ease; }
        @keyframes v2-fade-in { from { opacity: 0; } to { opacity: 1; } }
        .v2-privacy-modal { position: relative; background: var(--cream); border-radius: 24px; max-width: 640px; width: 100%; max-height: 85vh; overflow-y: auto; padding: 36px 32px; box-shadow: 0 30px 80px rgba(0,0,0,.3); }
        .v2-privacy-modal h2 { font-family: var(--serif); font-weight: 400; font-size: 28px; color: var(--ink); margin: 0 0 20px; }
        .v2-privacy-modal h2 em { color: var(--terracota); font-style: italic; }
        .v2-privacy-body { font-size: 14px; line-height: 1.6; color: var(--ink); }
        .v2-privacy-body p { margin: 0 0 14px; }
        .v2-privacy-body a { color: var(--terracota); }
        .v2-privacy-close { position: absolute; top: 16px; right: 18px; background: none; border: none; font-size: 28px; line-height: 1; color: var(--ink); opacity: .6; cursor: pointer; }
        .v2-privacy-close:hover { opacity: 1; }
        /* El aviso puede abrirse encima del cupón y de la barra de WhatsApp móvil */
        .v2-privacy-overlay { z-index: 10001; }

        /* BUEN FIN: banner superior — estilo Black Friday (solo colores y texto; sin logo ni arte oficial de "El Buen Fin").
           Contraste AA: acento #E4572E sobre #111 = 5.1:1; texto #111 sobre acento = 5.1:1; blanco sobre #111 = 18.9:1. */
        .v2-bf-banner {
          --bf-bg: #111111; --bf-accent: #E4572E; --bf-accent-hover: #F06A43; --bf-ink: #111111;
          position: relative; z-index: 20; background: var(--bf-bg); color: #fff;
          border-bottom: 3px solid var(--bf-accent);
          padding: 14px 56px 14px 24px; display: flex; align-items: center; justify-content: center;
          gap: 8px 24px; flex-wrap: wrap; text-align: center;
        }
        .v2-bf-tag {
          display: inline-block; margin-bottom: 6px; padding: 3px 10px; border-radius: 4px;
          background: var(--bf-accent); color: var(--bf-ink);
          font-family: var(--sans); font-size: 11px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; line-height: 1.4;
        }
        .v2-bf-text strong { display: block; font-family: var(--sans); font-weight: 800; font-size: 19px; line-height: 1.2; letter-spacing: -.01em; color: #fff; }
        .v2-bf-text strong em { font-style: normal; color: var(--bf-accent); }
        .v2-bf-text small { display: block; font-size: 12px; line-height: 1.4; color: rgba(255,255,255,.82); margin-top: 3px; }
        .v2-bf-count { display: inline-flex; gap: 6px; font-variant-numeric: tabular-nums; }
        .v2-bf-count span { background: var(--bf-accent); color: var(--bf-ink); border: none; border-radius: 8px; padding: 4px 8px; min-width: 44px; font-size: 16px; font-weight: 800; line-height: 1.1; }
        .v2-bf-count small { display: block; font-size: 9px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; opacity: .85; }
        .v2-bf-actions { display: flex; align-items: center; gap: 14px; }
        .v2-bf-actions .v2-btn { padding: 11px 20px; font-size: 13px; }
        .v2-bf-actions .v2-btn-primary { background: var(--bf-accent); color: var(--bf-ink); font-weight: 800; text-transform: uppercase; letter-spacing: .04em; }
        .v2-bf-actions .v2-btn-primary:hover { background: var(--bf-accent-hover); box-shadow: 0 10px 30px rgba(228,87,46,.35); }
        .v2-bf-actions .v2-btn-primary:focus-visible, .v2-bf-terms-link:focus-visible, .v2-bf-close:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
        .v2-bf-terms-link { background: none; border: none; padding: 0; font: inherit; font-size: 12px; color: #fff; opacity: .9; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
        .v2-bf-close { position: absolute; top: 8px; right: 10px; width: 36px; height: 36px; border: none; border-radius: 50%; background: rgba(255,255,255,.12); color: #fff; font-size: 20px; line-height: 1; cursor: pointer; }
        .v2-bf-terms { flex-basis: 100%; max-width: 760px; margin: 4px auto 0; text-align: left; font-size: 11px; line-height: 1.5; color: rgba(255,255,255,.85); background: rgba(255,255,255,.06); border-radius: 12px; padding: 10px 12px; }
        @media (max-width: 720px) {
          .v2-bf-banner { padding: 12px 48px 12px 16px; gap: 8px; }
          .v2-bf-tag { font-size: 10px; letter-spacing: .12em; margin-bottom: 5px; }
          .v2-bf-text strong { font-size: 16px; }
          .v2-bf-text small { font-size: 11px; }
          .v2-bf-count span { min-width: 40px; font-size: 14px; padding: 3px 6px; }
          .v2-bf-actions { gap: 12px; }
          .v2-bf-actions .v2-btn { padding: 10px 16px; font-size: 12px; }
          .v2-bf-close { top: 6px; right: 6px; width: 32px; height: 32px; font-size: 18px; }
        }

        /* PROMO DICIEMBRE "Aparta con tu aguinaldo": barra verde + guirnalda + bloque en lotes.
           Contraste: crema #f6f0e6 sobre #5e6f55 = 5.3:1; #2d2a26 sobre #e0a487 = 7.4:1. */
        .v2-ag-banner {
          position: relative; z-index: 20; background: #5e6f55; color: #f6f0e6;
          padding: 12px 56px 12px 24px; display: flex; align-items: center; justify-content: center;
          gap: 8px 22px; flex-wrap: wrap; text-align: center; font-family: var(--sans); font-size: 15px;
        }
        .v2-ag-banner strong { font-weight: 800; }
        .v2-ag-count { display: inline-flex; align-items: center; gap: 6px; font-variant-numeric: tabular-nums; font-size: 12px; letter-spacing: .06em; text-transform: uppercase; }
        .v2-ag-count b { background: rgba(246,240,230,.16); border-radius: 8px; padding: 4px 9px; font-size: 14px; letter-spacing: 0; text-transform: none; }
        .v2-ag-cta { color: #2d2a26; background: #e0a487; font-weight: 800; text-decoration: none; padding: 8px 16px; border-radius: 100px; }
        .v2-ag-cta:hover { background: #f6f0e6; }
        .v2-ag-banner .v2-bf-terms-link { color: #f6f0e6; }
        .v2-ag-banner .v2-bf-terms { color: rgba(246,240,230,.9); }
        .v2-ag-cta:focus-visible, .v2-ag-banner button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
        .v2-ag-garland { position: relative; z-index: 19; height: 34px; margin-bottom: -34px; pointer-events: none; overflow: hidden; }
        .v2-ag-garland svg { display: block; width: 100%; height: 34px; }
        .v2-ag-promo {
          position: relative; z-index: 1; margin: 0 0 40px; padding: 28px;
          border-radius: 24px; background: rgba(255,255,255,.08); border: 1px solid rgba(224,164,135,.45);
        }
        .v2-ag-promo h3 { font-family: var(--serif); font-weight: 400; font-size: 28px; line-height: 1.2; color: var(--cream); margin: 14px 0 10px; }
        .v2-ag-promo h3 em { font-style: italic; color: var(--terracota-soft); }
        .v2-ag-promo > p { margin: 0 0 16px; font-size: 15px; line-height: 1.5; color: rgba(246,240,230,.9); max-width: 620px; }
        .v2-ag-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; max-width: 640px; }
        .v2-ag-steps div { background: rgba(246,240,230,.1); border-radius: 16px; padding: 14px 16px; display: flex; flex-direction: column; gap: 2px; }
        .v2-ag-steps small { font-size: 11px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--terracota-soft); }
        .v2-ag-steps strong { font-family: var(--serif); font-weight: 400; font-size: 24px; color: var(--cream); }
        .v2-ag-steps span { font-size: 13px; color: rgba(246,240,230,.8); }
        .v2-ag-vig { display: block; margin-top: 10px; font-size: 12px; color: rgba(246,240,230,.75); }
        @media (max-width: 720px) {
          .v2-ag-banner { padding: 10px 48px 10px 16px; font-size: 13px; gap: 8px; }
          .v2-ag-garland { height: 24px; margin-bottom: -24px; }
          .v2-ag-garland svg { height: 24px; }
          .v2-ag-promo { padding: 20px 16px; margin-bottom: 28px; border-radius: 18px; }
          .v2-ag-promo h3 { font-size: 22px; }
          .v2-ag-steps { grid-template-columns: 1fr; }
        }

        /* NUEVA PREVENTA Calle Rancho Soyola (dentro de la tarjeta de lotes) */
        .v2-preventa {
          position: relative; z-index: 1; margin: 0 0 40px; padding: 28px;
          border-radius: 24px; background: rgba(255,255,255,.08); border: 1px solid rgba(224,164,135,.45);
        }
        .v2-preventa-tag { display: inline-block; background: var(--terracota); color: white; font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; padding: 6px 12px; border-radius: 100px; }
        .v2-preventa h3 { font-family: var(--serif); font-weight: 400; font-size: 28px; line-height: 1.2; color: var(--cream); margin: 14px 0 12px; }
        .v2-preventa h3 em { font-style: italic; color: var(--terracota-soft); }
        .v2-preventa-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; font-size: 15px; color: rgba(246,240,230,.9); }
        .v2-preventa-list li::before { content: '✦'; color: var(--terracota-soft); margin-right: 8px; }
        .v2-preventa-list strong { color: var(--cream); }
        .v2-preventa-list span { font-size: 13px; opacity: .75; }
        .v2-preventa-btn { margin-top: 20px; }
        .v2-nowrap { white-space: nowrap; }
        @media (max-width: 720px) {
          .v2-preventa { padding: 20px 16px; margin-bottom: 28px; border-radius: 18px; }
          .v2-preventa h3 { font-size: 22px; }
          .v2-preventa-list { font-size: 14px; }
          .v2-preventa-btn { width: 100%; justify-content: center; text-align: center; }
        }

        /* CUPÓN: modal */
        .v2-cupon-overlay { z-index: 10000; }
        .v2-cupon-modal { padding: 32px 28px 28px; }
        .v2-cupon-modal .v2-form { padding: 0; box-shadow: none; background: transparent; }
        /* La X debe quedar encima del form (el form tiene z-index: 1 y tapaba el botón de cerrar) */
        .v2-cupon-modal .v2-privacy-close { z-index: 2; }
        .v2-cupon-modal .v2-form h3 { margin-bottom: 8px; }
        .v2-cupon-lead { font-size: 14px; line-height: 1.5; color: rgba(45,42,38,.75); margin: 0 0 18px; }
        .v2-cupon-err { color: #c0392b; font-size: 12px; margin: 6px 0 0; }
        .v2-cupon-terms { font-size: 11px; line-height: 1.5; color: rgba(45,42,38,.6); margin: 18px 0 0; padding-top: 14px; border-top: 1px solid rgba(45,42,38,.12); }
        .v2-cupon-ok { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 12px; }
        .v2-cupon-code {
          font-family: var(--sans); font-weight: 800; font-size: 40px; letter-spacing: .08em; color: var(--terracota);
          background: white; border: 2px dashed var(--terracota); border-radius: 18px; padding: 14px 22px; user-select: all;
        }
        .v2-cupon-ok p { margin: 0; font-size: 15px; font-weight: 600; color: var(--sage-dark); }
        .v2-cupon-ok .v2-btn-wa { background: #25D366; color: white; width: 100%; justify-content: center; }
        @media (max-width: 720px) {
          .v2-cupon-modal { padding: 28px 18px 22px; border-radius: 20px; max-height: 88vh; }
          .v2-cupon-code { font-size: 34px; padding: 12px 18px; }
        }
      `}</style>

      {promoActiva && <V2BuenFinBanner onCupon={() => setCuponOpen(true)} />}
      {promoAguinaldo && <V2AguinaldoBanner />}

      <div style={{ position: 'relative' }} data-comment-anchor="018848739f-div-650-7">
      {typeof V2TopoParallax === 'function' && showTopo &&
        <V2TopoParallax accent={accent} primary={primary} speed={parallaxSpeed} />
        }
      {typeof ReactDOM !== 'undefined' && ReactDOM.createPortal(
          <div className="v2-floating-blobs" aria-hidden="true">
          <div className="v2-fblob v2-fblob-1" style={{ background: `radial-gradient(circle, ${accent}99 0%, transparent 70%)` }} />
          <div className="v2-fblob v2-fblob-2" style={{ background: `radial-gradient(circle, ${primary}88 0%, transparent 70%)` }} />
          <div className="v2-fblob v2-fblob-3" style={{ background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)` }} />
          <div className="v2-fblob v2-fblob-4" style={{ background: `radial-gradient(circle, ${primary}66 0%, transparent 70%)` }} />
          <div className="v2-fblob v2-fblob-5" style={{ background: `radial-gradient(circle, ${accent}44 0%, transparent 70%)` }} />
          <div className="v2-fblob v2-fblob-6" style={{ background: `radial-gradient(circle, ${primary}55 0%, transparent 70%)` }} />
          <div className="v2-fblob v2-fblob-7" style={{ background: `radial-gradient(circle, ${accent}66 0%, transparent 70%)` }} />
        </div>,
          document.body
        )}
      <header className="v2-header" data-comment-anchor="afd1dfce2b-header-695-7">
        <div className="v2-brand">
          <div className="v2-brand-mark">
            <img src="logo-farol.webp" alt="San Andrés" />
          </div>
          <div className="v2-brand-text">
            <small>Residencial</small>
            <strong>San <em>Andrés</em></strong>
          </div>
        </div>
        <nav className="v2-nav">
          <a href="#sobre">Sobre</a>
          <a href="#amenidades">Amenidades</a>
          <a href="#lotes">Lotes</a>
          <a href="#galeria">Galería</a>
          <a href="#ubicacion">Ubicación</a>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="v2-nav-cta" onClick={() => trackConv('whatsapp_click', { source: 'nav' })} data-comment-anchor="a12b8b33a7-a-719-11">Agendar visita →</a>
        </nav>
      </header>

      <section className="v2-hero" style={{ paddingTop: 80, paddingBottom: 100, minHeight: 'auto' }} data-comment-anchor="edd8961485-section-730-7">
        {showBoho && <V2BohoBg variant="a" intensity={intensity} />}
        <div className="v2-hero-content v2-fade">
          <span className="v2-eyebrow">Tulancingo · Hidalgo</span>
          <h1>
            Vive fuera<br />
            del <span className="v2-underline">asfalto</span>,<br />
            <em>cerca de todo.</em>
          </h1>
          <p className="sub">
            Terrenos residenciales desde 155 m² entre áreas verdes, con vigilante
            en caseta, circuito cerrado y pluma de acceso — en zona de plusvalía
            en aumento.
          </p>
          <div className="v2-hero-price">
            <strong>Desde ${PRECIO_M2} MXN por m² <span className="v2-hero-price-m2">· lotes de 155–200+ m²</span></strong>
            <span className="v2-hero-price-plan">30% de enganche + 12 mensualidades sin intereses</span>
            <span className="v2-hero-price-plan">Nueva preventa en Calle Rancho Soyola: <span className="v2-nowrap">${PREVENTA_SOYOLA.precioM2} MXN por m²</span></span>
            <small className="v2-hero-price-fine">Precio por m² de lista vigente a noviembre 2026: ${PRECIO_M2} en últimos lotes y ${PREVENTA_SOYOLA.precioM2} en nueva preventa de Calle Rancho Soyola, sujeto a cambio sin previo aviso; no incluye gastos notariales ni impuestos.</small>
          </div>
          <div className="v2-hero-ctas">
            <a className="v2-btn v2-btn-primary" href={WA_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackConv('whatsapp_click', { source: 'hero_precio' })}>Pregunta precio y disponibilidad por WhatsApp</a>
            <a className="v2-btn v2-btn-ghost" href={WA_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackConv('whatsapp_click', { source: 'hero' })} data-comment-anchor="99be9e3b4c-a-700-13">Agendar visita</a>
          </div>
          <div className="v2-trust-badge"><span aria-hidden="true">✓</span> Escrituración garantizada · título de propiedad</div>
          <div className="v2-hero-pills">
            <span className="v2-pill"><span className="v2-pill-dot" />Caseta 24/7</span>
            <span className="v2-pill"><span className="v2-pill-dot" />Calles adoquinadas</span>
            <span className="v2-pill"><span className="v2-pill-dot" />Áreas verdes</span>
            <span className="v2-pill"><span className="v2-pill-dot" />Servicios ocultos</span>
          </div>
        </div>
        <div className="v2-hero-visual v2-fade">
          <div className="v2-hero-frame">
            {/* El video (6.4 MB) solo se monta en desktop; en móvil ni se descarga (antes se ocultaba con CSS pero se bajaba igual). */}
            {typeof window !== 'undefined' && window.matchMedia('(min-width: 981px)').matches && (
              <video
                src="hero-video.mp4"
                autoPlay muted loop playsInline preload="metadata"
                style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0, zIndex: 1 }} />
            )}
            <img
                src="gallery-img-4.webp"
                alt="Pozo de cantera · Residencial San Andrés"
                fetchpriority="high"
                className="v2-hover-reveal" />

          </div>
          <div className="v2-hero-card-floating" data-comment-anchor="5dc4b1a697-div-782-11">
            <div className="v2-hero-card-icon">m²</div>
            <div className="v2-hero-card-text">
              <strong>155 m²</strong>
              <small>Superficie desde</small>
            </div>
          </div>
          <div className="v2-hero-badge-floating">{ULTIMOS_LOTES_TXT}</div>
        </div>
        <div className="v2-scroll" data-comment-anchor="26d3d13839-div-788-9">
          <span>Descubrir</span>
          <div className="v2-scroll-line" />
        </div>
      </section>
      </div>

      <div className="v2-marquee">
        <div className="v2-marquee-track">
          {Array.from({ length: 2 }).map((_, k) =>
          <React.Fragment key={k}>
              <span className="v2-marquee-item">Plusvalía en aumento</span>
              <span className="v2-marquee-item">Tu lugar ideal está aquí</span>
              <span className="v2-marquee-item">Construye tu futuro</span>
              <span className="v2-marquee-item">Lotes residenciales</span>
              <span className="v2-marquee-item">10 minutos del centro</span>
              <span className="v2-marquee-item">Seguridad y tranquilidad</span>
            </React.Fragment>
          )}
        </div>
      </div>

      {/* AMENIDADES */}
      <section className="v2-section" id="amenidades">
        {showBoho && <V2BohoBg variant="b" intensity={intensity} />}
        <div className="v2-fade" data-comment-anchor="e939c9dd1e-div-748-9">
        <div className="v2-section-head">
          <span className="v2-eyebrow">Amenidades</span>
          <h2>Todo lo que tu nuevo<br />hogar <em>necesita.</em></h2>
          <p>Un fraccionamiento completo, planeado al detalle para tu comodidad y la de tu familia.</p>
        </div>
        <div className="v2-amenities-grid">
          {[
            ['✦', 'Caseta 24/7', 'Acceso controlado las 24 horas con vigilancia permanente.'],
            ['◐', 'Circuito cerrado', 'Cámaras en accesos y áreas comunes para tu tranquilidad.'],
            ['❋', 'Áreas verdes', 'Espacios planificados con jardines y vegetación.'],
            ['⌘', 'Mobiliario urbano', 'Bancas, fuentes y arreglos paisajísticos.'],
            ['≡', 'Calles adoquinadas', 'Vialidades amplias y duraderas para circulación cómoda.'],
            ['⊟', 'Servicios ocultos', 'Agua, drenaje, electricidad y telecom bajo tierra.'],
            ['⊕', 'Acceso controlado', 'Pluma vehicular con tarjeta de acceso e identificación de visitantes.'],
            ['◈', 'Excelente ubicación', 'A minutos del centro de Tulancingo y autopista.'],
            ['❀', 'Plusvalía en aumento', 'Zona de alto crecimiento en Tulancingo.']].
            map(([icon, title, desc], i) =>
            <div key={i} className="v2-amenity-card">
              <div className="v2-amenity-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
            )}
        </div>
        </div>
      </section>

      {/* LOTES */}
      <section className="v2-section" id="lotes" style={{ paddingTop: 40 }} data-comment-anchor="7fdf99218f-section-777-7">
        <div className="v2-fade">
        <div className="v2-lots-card" data-comment-anchor="41c2a55d58-div-808-9">
          <div className="v2-section-head" style={{ position: 'relative', zIndex: 1, marginBottom: 0 }}>
            <span className="v2-eyebrow">Plano maestro</span>
            <h2>Últimos lotes<br /><em>de Calle Rancho Soyola</em></h2>
            <p>Vendemos por etapas para garantizar la consolidación del fraccionamiento.</p>
          </div>
          <div className="v2-lots-stats">
            <div className="v2-lots-stat v2-lots-stat--precio"><strong>${PRECIO_M2}<sup>m²</sup></strong><small>Calle Rancho Soyola<br />últimos lotes</small></div>
            <div className="v2-lots-stat v2-lots-stat--precio"><strong>${PREVENTA_SOYOLA.precioM2}<sup>m²</sup></strong><small>Calle Rancho Soyola<br />nueva preventa</small></div>
            <div className="v2-lots-stat"><strong>155<sup>m²</sup></strong><small>Superficie mínima</small></div>
            <div className="v2-lots-stat"><strong>200<sup>m²</sup></strong><small>Mayoría de los lotes</small></div>
          </div>
          <div className="v2-preventa" id="preventa">
            <span className="v2-preventa-tag">Preventa</span>
            <h3>Calle Rancho Soyola — <em>Nueva preventa</em></h3>
            <ul className="v2-preventa-list">
              <li><strong>${PREVENTA_SOYOLA.precioM2} MXN por m²</strong> · {PREVENTA_SOYOLA.listos.toLowerCase()}</li>
              <li>Mismo plan: 30% de enganche + 12 mensualidades sin intereses</li>
            </ul>
            {promoActiva && (
              <button type="button" className="v2-btn v2-btn-primary v2-preventa-btn" onClick={() => setCuponOpen(true)}>
                Buen Fin: obtener mi cupón de ${PROMO_BUENFIN.descuento} →
              </button>
            )}
          </div>
          {promoAguinaldo && (
            <div className="v2-ag-promo" id="aguinaldo">
              <span className="v2-preventa-tag">Promoción de diciembre</span>
              <h3>Aparta tu terreno <em>con tu aguinaldo</em></h3>
              <p>Paga ${PROMO_AGUINALDO.apartado} en diciembre y no vuelves a pagar hasta febrero. Mismo precio, mismo plan de 30% de enganche + 12 meses sin intereses.</p>
              <div className="v2-ag-steps">
                <div><small>Diciembre</small><strong>${PROMO_AGUINALDO.apartado}</strong><span>Apartas tu lote</span></div>
                <div><small>Febrero y marzo</small><strong>Enganche</strong><span>En dos partes iguales</span></div>
                <div><small>Desde abril</small><strong>12 MSI</strong><span>Sin intereses</span></div>
              </div>
              <a href={WA_AGUINALDO_URL} target="_blank" rel="noopener noreferrer" className="v2-btn v2-btn-primary v2-preventa-btn" onClick={() => trackConv('whatsapp_click', { source: 'aguinaldo_bloque' })}>Quiero apartar por WhatsApp →</a>
              <small className="v2-ag-vig">Válido del 1 al 31 de diciembre de 2026.</small>
            </div>
          )}
          {(() => {
            const [planoOpen, setPlanoOpen] = React.useState(false);
            return (
              <React.Fragment>
                <div className="v2-plan-wrap" onClick={() => setPlanoOpen(true)} title="Click para ampliar">
                  <div className="v2-plan-card">
                    <span className="v2-plan-card-label">Calle <em>Rancho Soyola</em></span>
                    <span className="v2-plan-tag">Etapa actual</span>
                    <img src="soyolaplano.webp" alt="Plano Calle Rancho Soyola" />
                  </div>
                  <div style={{textAlign:'center',padding:'8px 0 4px',fontSize:11,color:'rgba(45,42,38,.45)',letterSpacing:'.08em'}}>🔍 Toca para ampliar</div>
                </div>
                {planoOpen && ReactDOM.createPortal(
                  <div className="v2-plano-lb" onClick={() => setPlanoOpen(false)}>
                    <img src="soyolaplano.webp" alt="Plano Calle Rancho Soyola" onClick={e => e.stopPropagation()} />
                    <button className="v2-plano-lb-close" onClick={() => setPlanoOpen(false)}>✕</button>
                  </div>,
                  document.body
                )}
              </React.Fragment>
            );
          })()}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, marginTop: 40, position: 'relative', zIndex: 1 }}>
            <a className="v2-btn v2-btn-primary" href="#contacto">Solicitar últimos lotes →</a>
            <div className="v2-trust-badge" style={{ marginTop: 0 }}><span aria-hidden="true">✓</span> Escrituración garantizada · título de propiedad</div>
          </div>
        </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="v2-section" id="testimonios" style={{ paddingTop: 40 }}>
        <div className="v2-fade">
          <div className="v2-section-head">
            <span className="v2-eyebrow">Opiniones</span>
            <h2>Lo que dicen<br /><em>en Google.</em></h2>
          </div>
          {/* Reseñas reales tomadas de Google Maps, sin nombre por privacidad. */}
          <div className="v2-testimonials">
            {[
              'Buen lugar para vivir y fuera del bullicio de la ciudad.',
              'Con mucha plusvalía en tu inversión.',
              'Excelente servicio de vigilancia y control de acceso al fraccionamiento.',
              'Tranquilo, seguro y agradable lugar.',
            ].map((texto, i) => (
              <figure key={i} className="v2-testimonial-card">
                <div className="v2-testimonial-stars" aria-label="5 estrellas">★★★★★</div>
                <blockquote>"{texto}"</blockquote>
                <figcaption>Reseña en Google Maps</figcaption>
              </figure>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
            <a className="v2-btn v2-btn-ghost" href="https://www.google.com/maps/search/Residencial+San+Andr%C3%A9s+Tulancingo" target="_blank" rel="noopener noreferrer">Ver reseñas en Google Maps →</a>
          </div>
        </div>
      </section>

      {/* UBICACIÓN / MAPA */}
      <section className="v2-section" id="ubicacion" style={{ paddingTop: 56, paddingBottom: 0 }}>
        {showBoho && <V2BohoBg variant="a" intensity={intensity} />}
        <div className="v2-section-head v2-fade" style={{ position: 'relative', zIndex: 1 }}>
          <span className="v2-eyebrow">Ubicación</span>
          <h2>A 10 minutos del<br />centro de <em>Tulancingo.</em></h2>
          <p>Sobre la carretera Tulancingo–Pachuca, en una zona en pleno crecimiento, cerca de fraccionamientos consolidados y con fácil acceso a la autopista.</p>
        </div>
      </section>
      <section className="v2-map-section">
        <div className="v2-map-card v2-fade">
          {IN_APP_BROWSER ? (
            /* Los navegadores internos de Instagram/Facebook/TikTok no pueden cargar
               el iframe de Google Maps (ERR_BLOCKED_BY_RESPONSE): mostramos el mapa ilustrado. */
            <a className="v2-map-static" href={MAPS_URL} target="_blank" rel="noopener noreferrer" aria-label="Abrir la ubicación en Google Maps">
              <img src="/ubicacion-mapa.webp" alt="Mapa de ubicación de Residencial San Andrés sobre la carretera Tulancingo–Pachuca" loading="lazy" width="1200" height="1200" />
            </a>
          ) : (
            <>
              <iframe
                src="https://www.google.com/maps?q=20.1152008,-98.4097635&z=19&output=embed"
                allowFullScreen="" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Residencial San Andrés" />
              <div className="v2-map-overlay">
                <div className="v2-map-overlay-ic">◉</div>
                <div>
                  <small>Residencial</small>
                  <strong>San <em>Andrés</em></strong>
                  <small style={{ marginTop: 4 }}>Carr. Tulancingo–Pachuca, Hgo.</small>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="v2-map-cta">
          <a className="v2-btn v2-btn-ghost" href={MAPS_URL} target="_blank" rel="noopener noreferrer">Cómo llegar · Abrir en Google Maps →</a>
        </div>
      </section>

      {typeof V2Gallery === 'function' &&
      <V2Gallery
        accent={accent}
        primary={primary}
        serif={titleFont}
        sans={bodyFont}
        italicStyle={italicStyle} />

      }

      {/* CONTACTO */}
      <section className="v2-section" id="contacto" style={{ paddingTop: 24, paddingBottom: 56 }} data-comment-anchor="b90094551c-section-844-7">
        <div className="v2-section-head">
          <span className="v2-eyebrow">Contacto</span>
          <h2>Agenda <em>tu visita.</em></h2>
          <p>Déjanos tus datos y un asesor te contactará para mostrarte la lotificación, los precios y agendar un recorrido.</p>
        </div>
        <div className="v2-contact-grid">
          <ul className="v2-contact-list">
            <li>
              <div className="v2-ic ic" style={{ width: 44, height: 44, borderRadius: 14, background: 'var(--cream-2)', display: 'grid', placeItems: 'center', color: 'var(--sage-dark)', flexShrink: 0 }}>☎</div>
              <div>
                <small>Teléfono · WhatsApp</small>
                <a href="tel:+527751612654">+52 775 161 2654</a>
              </div>
            </li>
            <li>
              <div className="v2-ic ic" style={{ width: 44, height: 44, borderRadius: 14, background: 'var(--cream-2)', display: 'grid', placeItems: 'center', color: 'var(--sage-dark)', flexShrink: 0 }}>✉</div>
              <div>
                <small>Correo</small>
                <a href="mailto:sanandres.fraccionamiento@gmail.com" style={{ fontSize: 14 }}>sanandres.fraccionamiento@gmail.com</a>
              </div>
            </li>
            <li>
              <div className="v2-ic ic" style={{ width: 44, height: 44, borderRadius: 14, background: 'var(--cream-2)', display: 'grid', placeItems: 'center', color: 'var(--sage-dark)', flexShrink: 0 }}>◉</div>
              <div>
                <small>Dirección</small>
                <a href="https://maps.app.goo.gl/jfZzxHNvyYm3Ubpu6" target="_blank" rel="noopener noreferrer" style={{fontSize:14}}>Carr. Tulancingo–Pachuca km 4.5,<br/>Col. Santa Alicia,<br/>Tulancingo, Hidalgo, C.P. 43700</a>
              </div>
            </li>
          </ul>
          {(() => {
            const [fields, setFields] = React.useState({ nombre: '', telefono: '', email: '', mensaje: '' });
            const [status, setStatus] = React.useState('idle'); // idle | sending | ok | error
            const [accepted, setAccepted] = React.useState(false);
            const [sentName, setSentName] = React.useState(''); // nombre enviado, para el mensaje de WhatsApp post-form
            const set = k => e => setFields(f => ({ ...f, [k]: e.target.value }));
            const handleSubmit = async e => {
              e.preventDefault();
              if (!fields.nombre.trim() || !fields.telefono.trim()) return;
              if (!accepted) return;
              setStatus('sending');
              try {
                const body = new URLSearchParams({
                  'form-name': 'contacto',
                  ...fields,
                  'bot-field': '',
                });
                const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
                if (res.ok) { trackConv('form_submit'); setSentName(fields.nombre.trim()); setStatus('ok'); setFields({ nombre: '', telefono: '', email: '', mensaje: '' }); }
                else setStatus('error');
              } catch { setStatus('error'); }
            };
            if (status === 'ok') return (
              <div className="v2-form" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, minHeight: 280, textAlign: 'center' }}>
                <div style={{ fontSize: 48 }}>✓</div>
                <h3 style={{ margin: 0 }}>¡Mensaje recibido!</h3>
                <p style={{ color: 'var(--ink-soft)', margin: 0 }}>Un asesor te contactará pronto.</p>
                <a href={`https://wa.me/527751612654?text=${encodeURIComponent(`Hola, soy ${sentName || 'un interesado'}, me interesa un lote en San Andrés, ¿me pasan precios y planes de pago?`)}`} target="_blank" rel="noopener noreferrer" className="v2-btn v2-btn-ghost" style={{ marginTop: 8 }} onClick={() => trackConv('whatsapp_click', { source: 'post_form' })}>También escríbenos por WhatsApp →</a>
              </div>
            );
            return (
              <form className="v2-form" name="contacto" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit}>
                <input type="hidden" name="form-name" value="contacto" />
                <input name="bot-field" type="hidden" />
                <h3>Solicita <em>información</em></h3>
                <div className="v2-field">
                  <label>Nombre completo *</label>
                  <input type="text" name="nombre" value={fields.nombre} onChange={set('nombre')} placeholder="Tu nombre" required />
                </div>
                <div className="v2-field">
                  <label>Teléfono / WhatsApp *</label>
                  <input type="tel" name="telefono" value={fields.telefono} onChange={set('telefono')} placeholder="775 000 0000" required />
                </div>
                <div className="v2-field">
                  <label>Correo electrónico</label>
                  <input type="email" name="email" value={fields.email} onChange={set('email')} placeholder="tucorreo@gmail.com" />
                </div>
                <div className="v2-field">
                  <label>Mensaje</label>
                  <textarea name="mensaje" rows="3" value={fields.mensaje} onChange={set('mensaje')} placeholder="Hola, me interesa conocer los lotes disponibles..." />
                </div>
                <label className="v2-consent">
                  <input type="checkbox" name="privacidad" checked={accepted} onChange={e => setAccepted(e.target.checked)} required />
                  <span>He leído y acepto el <button type="button" className="v2-link-btn" onClick={() => setPrivacyOpen(true)}>Aviso de Privacidad</button> y el tratamiento de mis datos personales.</span>
                </label>
                {status === 'error' && <p style={{ color: '#c0392b', fontSize: 13, margin: '0 0 8px' }}>Error al enviar. Intenta de nuevo o escríbenos por WhatsApp.</p>}
                <button type="submit" className="v2-btn v2-btn-primary v2-form-btn" disabled={status === 'sending' || !accepted}>
                  {status === 'sending' ? 'Enviando…' : 'Enviar mensaje →'}
                </button>
              </form>
            );
          })()}
        </div>
      </section>

      <footer className="v2-footer">
        <div className="v2-footer-name">San <em>Andrés</em></div>
        <div className="v2-footer-social">
          <a href="https://www.facebook.com/fraccionamiento.sanandres" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a href="https://www.instagram.com/fraccionamiento.sanandres/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="none" stroke="currentColor" strokeWidth="2"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          </a>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" onClick={() => trackConv('whatsapp_click', { source: 'footer' })}>
            <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          </a>
        </div>
        <p>© 2026 Residencial San Andrés · Tulancingo, Hidalgo</p>
        <p style={{ marginTop: 4 }}>
          <button type="button" className="v2-footer-link" onClick={() => setPrivacyOpen(true)}>Aviso de Privacidad</button>
        </p>
      </footer>

      {/* MODAL: Aviso de Privacidad (LFPDPPP) */}
      {privacyOpen && (
        <div className="v2-privacy-overlay" onClick={() => setPrivacyOpen(false)} role="dialog" aria-modal="true" aria-label="Aviso de Privacidad">
          <div className="v2-privacy-modal" onClick={e => e.stopPropagation()}>
            <button type="button" className="v2-privacy-close" onClick={() => setPrivacyOpen(false)} aria-label="Cerrar">×</button>
            <h2>Aviso de <em>Privacidad</em></h2>
            <div className="v2-privacy-body">
              <p><strong>Responsable.</strong> Residencial San Andrés (en adelante, "el Responsable"), con domicilio en Carr. Tulancingo–Pachuca km 4.5, Col. Santa Alicia, Tulancingo, Hidalgo, C.P. 43700, es responsable del tratamiento y protección de sus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).</p>
              <p><strong>Datos que recabamos.</strong> Nombre, teléfono, correo electrónico y el mensaje que usted nos proporcione a través del formulario de contacto.</p>
              <p><strong>Finalidades.</strong> Sus datos serán utilizados para: (i) atender su solicitud de información sobre los lotes y servicios del fraccionamiento; (ii) contactarle por teléfono, WhatsApp o correo electrónico; y (iii) darle seguimiento comercial. No usaremos sus datos para finalidades distintas sin su consentimiento.</p>
              <p><strong>Transferencias.</strong> No transferimos sus datos personales a terceros sin su consentimiento, salvo en los casos previstos por el artículo 37 de la LFPDPPP.</p>
              <p><strong>Derechos ARCO.</strong> Usted puede ejercer en cualquier momento sus derechos de Acceso, Rectificación, Cancelación u Oposición (ARCO), así como revocar su consentimiento, enviando su solicitud al correo <a href="mailto:sanandres.fraccionamiento@gmail.com">sanandres.fraccionamiento@gmail.com</a>.</p>
              <p><strong>Cambios al aviso.</strong> Este aviso de privacidad puede sufrir modificaciones; las actualizaciones se publicarán en este mismo sitio web.</p>
              <p style={{ opacity: .7, fontSize: 13 }}>Última actualización: mayo 2026.</p>
            </div>
            <button type="button" className="v2-btn v2-btn-primary" onClick={() => setPrivacyOpen(false)} style={{ marginTop: 8 }}>Entendido</button>
          </div>
        </div>
      )}

      {/* MODAL: Cupón Buen Fin */}
      {promoActiva && cuponOpen && (
        <V2CuponModal onClose={() => setCuponOpen(false)} onPrivacy={() => setPrivacyOpen(true)} />
      )}

      {/* WhatsApp FAB */}
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="v2-wa-fab"
        aria-label="Contactar por WhatsApp"
        onClick={() => trackConv('whatsapp_click', { source: 'fab' })}
      >
        <span className="v2-wa-fab-label">Escríbenos por WhatsApp</span>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>);

}

// === Promo Buen Fin: helpers y componentes ===

// Re-render periódico para countdown y auto-ocultar la promo al vencer.
function useNow(intervalMs) {
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

// Guarda utm_source de la URL para que sobreviva a la navegación dentro de la sesión.
const UTM_KEY = 'sa_utm_source';
function guardarUtmSource() {
  try {
    const src = new URLSearchParams(window.location.search).get('utm_source');
    if (src) sessionStorage.setItem(UTM_KEY, src);
  } catch {}
}
function canalDesdeUtm() {
  let src = '';
  try { src = new URLSearchParams(window.location.search).get('utm_source') || ''; } catch {}
  if (!src) { try { src = sessionStorage.getItem(UTM_KEY) || ''; } catch {} }
  src = src.toLowerCase().trim();
  if (src === 'facebook' || src === 'fb') return 'FB';
  if (src === 'instagram' || src === 'ig') return 'IG';
  if (src === 'google') return 'GA';
  return 'WEB';
}

// El código del cupón lo genera el servidor (mismo WhatsApp => mismo código).
// Ver netlify/functions/cupon-codigo.js y netlify/lib/cupon.js.
const CUPON_CODIGO_URL = '/.netlify/functions/cupon-codigo';
async function pedirCodigoCupon(whatsapp) {
  const res = await fetch(CUPON_CODIGO_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ whatsapp }),
  });
  if (!res.ok) throw new Error('cupon-codigo ' + res.status);
  const data = await res.json();
  if (!data || !/^BF30-[A-HJ-NP-Z2-9]{6}$/.test(String(data.codigo || ''))) throw new Error('codigo invalido');
  return data.codigo;
}

function V2BuenFinBanner({ onCupon }) {
  const DISMISS_KEY = 'sa_bf_banner_cerrado';
  const [closed, setClosed] = React.useState(() => {
    try { return sessionStorage.getItem(DISMISS_KEY) === '1'; } catch { return false; }
  });
  const [showTerms, setShowTerms] = React.useState(false);
  const now = useNow(1000);
  if (closed || !promoBuenFinActiva(now)) return null;

  const diff = Math.max(0, PROMO_BUENFIN.fin - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff / 3600000) % 24;
  const m = Math.floor(diff / 60000) % 60;
  const s = Math.floor(diff / 1000) % 60;
  const pad = v => String(v).padStart(2, '0');
  const close = () => {
    setClosed(true);
    try { sessionStorage.setItem(DISMISS_KEY, '1'); } catch {}
  };

  return (
    <div className="v2-bf-banner" role="region" aria-label="Promoción Buen Fin">
      <div className="v2-bf-text">
        <span className="v2-bf-tag">Buen Fin · Black Friday</span>
        <strong>Buen Fin en San Andrés: <em>${PROMO_BUENFIN.descuento} de descuento</em> en tu lote</strong>
        <small>Calle Rancho Soyola: últimos lotes + nueva preventa · 30% de enganche + 12 meses sin intereses</small>
      </div>
      <div className="v2-bf-count" aria-label={`Termina en ${d} días ${h} horas ${m} minutos`}>
        <span>{d}<small>días</small></span>
        <span>{pad(h)}<small>hrs</small></span>
        <span>{pad(m)}<small>min</small></span>
        <span>{pad(s)}<small>seg</small></span>
      </div>
      <div className="v2-bf-actions">
        <button type="button" className="v2-btn v2-btn-primary" onClick={onCupon}>Obtener mi cupón</button>
        <button type="button" className="v2-bf-terms-link" onClick={() => setShowTerms(v => !v)} aria-expanded={showTerms}>
          {showTerms ? 'Ocultar términos' : 'Ver términos'}
        </button>
      </div>
      {showTerms && <p className="v2-bf-terms">{PROMO_TERMINOS}</p>}
      <button type="button" className="v2-bf-close" onClick={close} aria-label="Cerrar promoción">×</button>
    </div>
  );
}

function V2AguinaldoBanner() {
  const DISMISS_KEY = 'sa_ag_banner_cerrado';
  const [closed, setClosed] = React.useState(() => {
    try { return sessionStorage.getItem(DISMISS_KEY) === '1'; } catch { return false; }
  });
  const [showTerms, setShowTerms] = React.useState(false);
  const now = useNow(1000);
  if (closed || !promoAguinaldoActiva(now)) return null;

  const diff = Math.max(0, PROMO_AGUINALDO.fin - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff / 3600000) % 24;
  const m = Math.floor(diff / 60000) % 60;
  const pad = v => String(v).padStart(2, '0');
  const close = () => {
    setClosed(true);
    try { sessionStorage.setItem(DISMISS_KEY, '1'); } catch {}
  };

  return (
    <React.Fragment>
      <div className="v2-ag-banner" role="region" aria-label="Promoción de diciembre">
        <span><strong>Aparta con tu aguinaldo:</strong> ${PROMO_AGUINALDO.apartado} hoy y tu siguiente pago hasta febrero</span>
        <span className="v2-ag-count" aria-label={`Termina en ${d} días ${h} horas ${m} minutos`}>
          Termina en <b>{d} días</b><b>{pad(h)} h</b><b>{pad(m)} min</b>
        </span>
        <a href={WA_AGUINALDO_URL} target="_blank" rel="noopener noreferrer" className="v2-ag-cta" onClick={() => trackConv('whatsapp_click', { source: 'aguinaldo_banner' })}>Quiero apartar →</a>
        <button type="button" className="v2-bf-terms-link" onClick={() => setShowTerms(v => !v)} aria-expanded={showTerms}>
          {showTerms ? 'Ocultar términos' : 'Ver términos'}
        </button>
        {showTerms && <p className="v2-bf-terms">{PROMO_AGUINALDO_TERMINOS}</p>}
        <button type="button" className="v2-bf-close" onClick={close} aria-label="Cerrar promoción">×</button>
      </div>
      <div className="v2-ag-garland" aria-hidden="true">
        <svg viewBox="0 0 1440 34" preserveAspectRatio="xMidYMin slice">
          <path d="M0 2 Q 120 38 240 10 T 480 10 T 720 10 T 960 10 T 1200 10 T 1440 2" fill="none" stroke="#5e6f55" strokeWidth="2" />
          <circle cx="60" cy="18" r="6" fill="#c97e5d" /><circle cx="180" cy="26" r="6" fill="#e0a487" /><circle cx="300" cy="16" r="6" fill="#5e6f55" /><circle cx="420" cy="22" r="6" fill="#c97e5d" /><circle cx="540" cy="20" r="6" fill="#e0a487" /><circle cx="660" cy="18" r="6" fill="#5e6f55" /><circle cx="780" cy="20" r="6" fill="#c97e5d" /><circle cx="900" cy="22" r="6" fill="#e0a487" /><circle cx="1020" cy="18" r="6" fill="#5e6f55" /><circle cx="1140" cy="20" r="6" fill="#c97e5d" /><circle cx="1260" cy="22" r="6" fill="#e0a487" /><circle cx="1380" cy="18" r="6" fill="#5e6f55" />
        </svg>
      </div>
    </React.Fragment>
  );
}

function V2CuponModal({ onClose, onPrivacy }) {
  const [fields, setFields] = React.useState({ nombre: '', whatsapp: '', email: '' });
  const [acepta, setAcepta] = React.useState(false);
  const [status, setStatus] = React.useState('idle'); // idle | sending | ok | error | code_error
  const [waError, setWaError] = React.useState('');
  const [result, setResult] = React.useState(null); // { nombre, codigo }
  const set = k => e => setFields(f => ({ ...f, [k]: e.target.value }));

  React.useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const normalizaWa = v => {
    let digits = (v || '').replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('52')) digits = digits.slice(2);
    return digits;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const nombre = fields.nombre.trim();
    const whatsapp = normalizaWa(fields.whatsapp);
    if (whatsapp.length !== 10) { setWaError('Escribe tu WhatsApp a 10 dígitos, ej. 775 123 4567.'); return; }
    setWaError('');
    if (!nombre || !fields.email.trim() || !acepta) return;
    setStatus('sending');
    let codigo;
    try {
      codigo = await pedirCodigoCupon(whatsapp);
    } catch {
      setStatus('code_error');
      return;
    }
    try {
      const body = new URLSearchParams({
        'form-name': PROMO_BUENFIN.formName,
        nombre,
        whatsapp,
        email: fields.email.trim(),
        acepta_promociones: 'si',
        codigo,
        canal: canalDesdeUtm(),
        'bot-field': '',
      });
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
      if (res.ok) {
        trackConv('form_submit', { source: 'cupon_buenfin' });
        setResult({ nombre, codigo });
        setStatus('ok');
      } else setStatus('error');
    } catch { setStatus('error'); }
  };

  const waHref = result
    ? `https://wa.me/527751612654?text=${encodeURIComponent(`Hola, soy ${result.nombre}. Quiero aplicar mi cupón ${result.codigo} de $30,000 para un lote en San Andrés. ¿Me pasan disponibilidad?`)}`
    : '#';

  return (
    <div className="v2-privacy-overlay v2-cupon-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Cupón Buen Fin">
      <div className="v2-privacy-modal v2-cupon-modal" onClick={e => e.stopPropagation()}>
        <button type="button" className="v2-privacy-close" onClick={onClose} aria-label="Cerrar">×</button>
        {status === 'ok' && result ? (
          <div className="v2-cupon-ok">
            <h2 style={{ margin: 0 }}>¡Tu <em>cupón</em> está listo!</h2>
            <div className="v2-cupon-code" data-testid="cupon-codigo">{result.codigo}</div>
            <p>Tu cupón de $30,000 está activo hasta el 30 de noviembre</p>
            <a
              className="v2-btn v2-btn-wa"
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConv('whatsapp_click', { source: 'cupon' })}
            >Aplicar mi cupón por WhatsApp</a>
            <small style={{ fontSize: 12, color: 'rgba(45,42,38,.6)' }}>Guarda tu código o tómale captura de pantalla.</small>
            <p className="v2-cupon-terms" style={{ fontWeight: 400, color: 'rgba(45,42,38,.6)', fontSize: 11 }}>{PROMO_TERMINOS}</p>
          </div>
        ) : (
          <form className="v2-form" name={PROMO_BUENFIN.formName} data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit}>
            <input type="hidden" name="form-name" value={PROMO_BUENFIN.formName} />
            <input name="bot-field" type="hidden" />
            <h3>Obtén tu cupón de <em>${PROMO_BUENFIN.descuento}</em></h3>
            <p className="v2-cupon-lead">Regístrate y recibe tu código personal para los últimos lotes de Calle Rancho Soyola o su nueva preventa. Válido hasta el 30 de noviembre.</p>
            <div className="v2-field">
              <label htmlFor="bf-nombre">Nombre *</label>
              <input id="bf-nombre" type="text" name="nombre" autoComplete="name" maxLength={60} value={fields.nombre} onChange={set('nombre')} placeholder="Tu nombre" required />
            </div>
            <div className="v2-field">
              <label htmlFor="bf-wa">WhatsApp (10 dígitos) *</label>
              <input id="bf-wa" type="tel" name="whatsapp" inputMode="numeric" autoComplete="tel-national" value={fields.whatsapp} onChange={set('whatsapp')} placeholder="775 000 0000" required aria-invalid={!!waError} />
              {waError && <p className="v2-cupon-err" role="alert">{waError}</p>}
            </div>
            <div className="v2-field">
              <label htmlFor="bf-email">Correo *</label>
              <input id="bf-email" type="email" name="email" autoComplete="email" maxLength={100} value={fields.email} onChange={set('email')} placeholder="tucorreo@gmail.com" required />
            </div>
            <label className="v2-consent">
              <input type="checkbox" name="acepta_promociones" checked={acepta} onChange={e => setAcepta(e.target.checked)} required />
              <span>Acepto recibir promociones de San Andrés por correo. Consulta el <button type="button" className="v2-link-btn" onClick={onPrivacy}>Aviso de Privacidad</button>.</span>
            </label>
            {status === 'error' && <p style={{ color: '#c0392b', fontSize: 13, margin: '0 0 8px' }}>Error al enviar. Intenta de nuevo o escríbenos por WhatsApp.</p>}
            {status === 'code_error' && (
              <div className="v2-cupon-code-error" role="alert">
                <p style={{ color: '#c0392b', fontSize: 13, margin: '0 0 8px' }}>No pudimos generar tu cupón, intenta de nuevo o escríbenos por WhatsApp</p>
                <a className="v2-btn v2-btn-ghost" href={WA_URL} target="_blank" rel="noopener noreferrer" style={{ width: '100%', justifyContent: 'center', marginBottom: 8 }} onClick={() => trackConv('whatsapp_click', { source: 'cupon_error' })}>Escríbenos por WhatsApp</a>
              </div>
            )}
            <button type="submit" className="v2-btn v2-btn-primary v2-form-btn" disabled={status === 'sending' || !acepta}>
              {status === 'sending' ? 'Generando…' : 'Obtener mi cupón →'}
            </button>
            <p className="v2-cupon-terms">{PROMO_TERMINOS}</p>
          </form>
        )}
      </div>
    </div>
  );
}

function V2Lantern({ size = 22 }) {
  return (
    <svg viewBox="0 0 32 56" width={size} height={size * 56 / 32} fill="none" stroke="currentColor" style={{ color: 'var(--terracota)' }}>
      <path d="M16 2 L16 8" strokeWidth="1.2" />
      <path d="M11 8 L21 8" strokeWidth="1.2" />
      <path d="M10 10 L22 10 L20 14 L12 14 Z" strokeWidth="1" fill="rgba(224,164,135,.15)" />
      <rect x="11" y="14" width="10" height="20" strokeWidth="1" fill="rgba(224,164,135,.18)" />
      <line x1="13" y1="14" x2="13" y2="34" strokeWidth=".5" opacity=".6" />
      <line x1="16" y1="14" x2="16" y2="34" strokeWidth=".5" opacity=".6" />
      <line x1="19" y1="14" x2="19" y2="34" strokeWidth=".5" opacity=".6" />
      <path d="M10 34 L22 34 L21 38 L11 38 Z" strokeWidth="1" />
      <path d="M13 38 L13 44 L19 44 L19 38" strokeWidth="1" />
      <circle cx="16" cy="24" r="2.5" fill="rgba(255,210,170,.7)" stroke="none" />
    </svg>);

}

const SITE_TWEAKS = {
  primaryColor: '#7a8b6f',
  accentColor: '#c97e5d',
  titleFont: '"Fraunces", Georgia, serif',
  bodyFont: '"Manrope", system-ui, sans-serif',
  heroLayout: 'split',
  density: 1,
  intensity: 0,
  italicsOff: false,
  parallaxSpeed: 0,
  showTopo: true,
  showBoho: false,
};
createRoot(document.getElementById('root'))
  .render(<V2NaturalOrganic tweaks={SITE_TWEAKS} />);
const _ld = document.getElementById('root-loading');
if (_ld) _ld.remove();
