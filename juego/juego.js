/* =========================================================
   ¿NATURAL O BASURA? — juego de Los Guerreros del Mediterráneo
   Para añadir un objeto nuevo: añade un bloque a OBJETOS
   (nombre, tipo "natural" o "basura", dato y su dibujo SVG).
   ========================================================= */
(function () {
  "use strict";

  const POR_PARTIDA = 10;   // objetos por partida (mitad natural, mitad basura)

  /* ---------- Dibujos (SVG 100×100) ---------- */
  const SVG = {
    caracola: `<path d="M20 70 Q10 40 40 22 Q70 8 82 40 Q90 66 62 80 Q40 88 30 80 Z" fill="#f3c9a6" stroke="#b87a52" stroke-width="3"/>
      <path d="M78 42 Q70 22 50 26 Q32 32 36 52 Q40 66 56 62 Q68 56 62 46 Q56 38 50 46" fill="none" stroke="#b87a52" stroke-width="4" stroke-linecap="round"/>
      <path d="M20 70 Q8 84 4 92 Q22 86 32 80" fill="#e9b48c" stroke="#b87a52" stroke-width="3"/>`,
    concha: `<path d="M50 88 L14 42 Q20 14 50 10 Q80 14 86 42 Z" fill="#fbe3d0" stroke="#c98f6e" stroke-width="3"/>
      <g stroke="#e0a98a" stroke-width="3" fill="none"><path d="M50 86 L50 14"/><path d="M50 86 L30 18"/><path d="M50 86 L70 18"/><path d="M50 86 L18 36"/><path d="M50 86 L82 36"/></g>
      <path d="M40 86 h20 l-4 8 h-12 z" fill="#e7b99c" stroke="#c98f6e" stroke-width="2"/>`,
    bola: `<ellipse cx="50" cy="56" rx="36" ry="30" fill="#9b7442"/>
      <g stroke="#6e4e26" stroke-width="2.4" stroke-linecap="round" fill="none">
      <path d="M22 50 q8 -10 18 -4"/><path d="M48 32 q10 6 20 0"/><path d="M60 60 q8 -8 16 2"/><path d="M28 68 q10 4 18 -4"/><path d="M44 50 q6 6 14 0"/><path d="M70 44 q4 6 10 4"/><path d="M36 40 q-6 2 -10 8"/><path d="M52 74 q8 2 14 -4"/></g>
      <g stroke="#c9a46a" stroke-width="1.6" stroke-linecap="round"><path d="M14 52 l-6 -3"/><path d="M86 58 l7 -2"/><path d="M50 26 l1 -6"/><path d="M30 80 l-4 5"/><path d="M72 80 l4 5"/></g>`,
    hojas: `<g fill="none" stroke-linecap="round" stroke-width="7">
      <path d="M8 80 Q40 60 92 70" stroke="#8a7a3c"/><path d="M6 66 Q46 50 90 58" stroke="#a2864a"/><path d="M12 90 Q52 76 94 84" stroke="#6f6a33"/><path d="M14 54 Q50 44 80 46" stroke="#b39a5c"/></g>`,
    piedra: `<path d="M14 70 Q10 44 36 36 Q60 28 80 40 Q94 52 86 70 Q76 84 48 84 Q20 84 14 70 Z" fill="#a9a59d" stroke="#77736c" stroke-width="3"/>
      <path d="M30 50 Q44 42 58 46" stroke="#d3d0ca" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    pina: `<ellipse cx="50" cy="56" rx="26" ry="34" fill="#8b5a2b"/>
      <g fill="#a86f36" stroke="#5e3a17" stroke-width="2">
      <path d="M36 36 l14 -8 l14 8 l-14 8z"/><path d="M28 52 l14 -8 l14 8 l-14 8z"/><path d="M44 52 l14 -8 l14 8 l-14 8z"/><path d="M36 68 l14 -8 l14 8 l-14 8z"/><path d="M42 82 l8 -6 l8 6 l-8 6z"/></g>
      <path d="M50 22 v-12" stroke="#5e3a17" stroke-width="5" stroke-linecap="round"/>`,
    madera: `<path d="M8 62 Q30 52 60 56 Q80 58 94 48 L96 58 Q80 70 58 68 Q30 66 10 74 Z" fill="#c9b08a" stroke="#8d7552" stroke-width="3"/>
      <path d="M60 56 Q66 40 76 34" stroke="#8d7552" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M22 64 Q40 60 54 62" stroke="#a8916c" stroke-width="2" fill="none"/>`,
    pluma: `<path d="M20 86 Q40 40 84 14 Q70 54 26 84 Z" fill="#f4f6f8" stroke="#b9c2c9" stroke-width="2.5"/>
      <path d="M14 92 Q48 52 84 14" stroke="#9aa4ab" stroke-width="3" fill="none" stroke-linecap="round"/>`,

    tapon: `<ellipse cx="50" cy="70" rx="30" ry="12" fill="#1a73c9"/>
      <rect x="20" y="40" width="60" height="30" fill="#2b8ae0"/>
      <ellipse cx="50" cy="40" rx="30" ry="12" fill="#5fb0f5"/>
      <g stroke="#1a73c9" stroke-width="3"><path d="M26 48 v20"/><path d="M36 51 v20"/><path d="M46 52 v20"/><path d="M56 52 v20"/><path d="M66 51 v20"/><path d="M75 48 v20"/></g>`,
    colilla: `<g transform="rotate(-18 50 50)"><rect x="10" y="42" width="56" height="16" rx="3" fill="#f7f4ee" stroke="#cfc8bb" stroke-width="2"/>
      <rect x="62" y="42" width="28" height="16" rx="3" fill="#e5a04b" stroke="#b97a2e" stroke-width="2"/>
      <path d="M10 42 h6 v16 h-6 z" fill="#6b6b6b"/><g fill="#c78636"><circle cx="70" cy="47" r="1.6"/><circle cx="78" cy="53" r="1.6"/><circle cx="84" cy="46" r="1.6"/></g></g>`,
    bolsa: `<path d="M20 34 L80 34 L86 88 Q50 96 14 88 Z" fill="#eef6fb" stroke="#a9c3d3" stroke-width="3" opacity=".95"/>
      <path d="M32 34 Q30 10 42 12 Q48 14 44 34" fill="none" stroke="#a9c3d3" stroke-width="4"/>
      <path d="M68 34 Q70 10 58 12 Q52 14 56 34" fill="none" stroke="#a9c3d3" stroke-width="4"/>
      <path d="M34 50 Q50 62 66 48 M30 72 Q46 66 70 76" stroke="#cfe0ea" stroke-width="3" fill="none"/>`,
    red: `<g stroke="#2a9d8f" stroke-width="3" fill="none" stroke-linecap="round">
      <path d="M10 30 Q30 50 14 70 Q40 60 50 86 Q60 60 88 72 Q70 50 90 28 Q60 40 50 12 Q40 40 10 30 Z"/>
      <path d="M20 40 L80 66 M18 62 L84 36 M34 22 L64 84 M66 18 L36 82"/></g>
      <g fill="#e9c46a"><circle cx="14" cy="70" r="5"/><circle cx="88" cy="72" r="5"/></g>`,
    lata: `<rect x="28" y="16" width="44" height="70" rx="6" fill="#d62f3a"/>
      <ellipse cx="50" cy="18" rx="22" ry="6" fill="#c7cbd1" stroke="#8f959c" stroke-width="2"/>
      <rect x="28" y="40" width="44" height="18" fill="#fff" opacity=".85"/>
      <path d="M36 49 q14 -10 28 0" stroke="#d62f3a" stroke-width="3" fill="none"/>
      <path d="M30 62 l40 6 M30 74 l40 -4" stroke="#a11f28" stroke-width="3"/>`,
    botella: `<path d="M42 8 h16 v10 q0 6 8 12 q6 6 6 16 v44 q0 6 -6 6 h-32 q-6 0 -6 -6 v-44 q0 -10 6 -16 q8 -6 8 -12 z" fill="#bfe6f5" stroke="#6fb3cf" stroke-width="3" opacity=".95"/>
      <rect x="40" y="4" width="20" height="9" rx="2" fill="#2b8ae0"/>
      <rect x="28" y="50" width="44" height="18" fill="#6fcf97"/>`,
    pajita: `<g transform="rotate(30 50 50)"><rect x="44" y="6" width="12" height="88" rx="4" fill="#fff"/>
      <g fill="#ff5a7a"><path d="M44 14 l12 -6 v10 l-12 6z"/><path d="M44 34 l12 -6 v10 l-12 6z"/><path d="M44 54 l12 -6 v10 l-12 6z"/><path d="M44 74 l12 -6 v10 l-12 6z"/></g>
      <rect x="44" y="6" width="12" height="88" rx="4" fill="none" stroke="#e0a2ae" stroke-width="2"/></g>`,
    globo: `<ellipse cx="50" cy="38" rx="24" ry="28" fill="#f25c54"/>
      <path d="M46 66 l4 -4 l4 4 z" fill="#c53f39"/>
      <path d="M50 66 Q40 78 52 86 Q62 92 50 98" stroke="#555" stroke-width="2" fill="none"/>
      <ellipse cx="40" cy="28" rx="6" ry="9" fill="#fff" opacity=".45"/>`
  };

  /* ---------- Objetos de la playa ---------- */
  const OBJETOS = [
    // Naturales: se quedan en la playa
    { id: "caracola", nombre: "una caracola", tipo: "natural", dato: "Fue la casa de un animal marino. Si se queda en la playa, puede servir de refugio a un cangrejo ermitaño." },
    { id: "concha", nombre: "una concha", tipo: "natural", dato: "Con el tiempo las olas rompen las conchas en trocitos y se convierten en arena. ¡Déjala en la playa!" },
    { id: "bola", nombre: "una bola de posidonia", tipo: "natural", dato: "El mar enrolla las fibras de la posidonia hasta hacer estas bolas. ¡Con ellas nacimos los Guerreros!" },
    { id: "hojas", nombre: "hojas de posidonia", tipo: "natural", dato: "No es suciedad: estos montones de hojas frenan las olas y evitan que el mar se lleve la arena." },
    { id: "piedra", nombre: "una piedra", tipo: "natural", dato: "Las piedras son parte de la cala. Si cada visitante se llevara una, ¡la playa desaparecería!" },
    { id: "pina", nombre: "una piña", tipo: "natural", dato: "Ha caído de los pinos que rodean la cala. Sus semillas pueden hacer crecer pinos nuevos." },
    { id: "madera", nombre: "una rama", tipo: "natural", dato: "Una rama que ha traído el mar. Es madera: se deshace poco a poco sin contaminar." },
    { id: "pluma", nombre: "una pluma de gaviota", tipo: "natural", dato: "Se le ha caído a una gaviota. Las plumas son naturales y la playa se encarga de ellas." },
    // Basura: a la bolsa
    { id: "tapon", nombre: "un tapón", tipo: "basura", dato: "Los tapones de plástico son de lo que más se encuentra en las playas. ¡Al contenedor amarillo!" },
    { id: "colilla", nombre: "una colilla", tipo: "basura", dato: "Una colilla tiene sustancias tóxicas que ensucian el agua. ¡Nunca en la arena!" },
    { id: "bolsa", nombre: "una bolsa de plástico", tipo: "basura", dato: "En el agua, una tortuga puede confundir una bolsa con una medusa y comérsela." },
    { id: "red", nombre: "un trozo de red de pesca", tipo: "basura", dato: "Las redes perdidas atrapan peces, tortugas y delfines. El Pulpo las retira del fondo del mar." },
    { id: "lata", nombre: "una lata", tipo: "basura", dato: "Una lata tarda muchísimos años en desaparecer. ¡Pero se puede reciclar en el contenedor amarillo!" },
    { id: "botella", nombre: "una botella de plástico", tipo: "basura", dato: "Con el sol y las olas el plástico se rompe en trocitos diminutos, los microplásticos, que se comen los peces." },
    { id: "pajita", nombre: "una pajita", tipo: "basura", dato: "Las pajitas son tan ligeras que el viento las lleva al mar enseguida." },
    { id: "globo", nombre: "un globo", tipo: "basura", dato: "Los globos que se escapan acaban en el mar, y los animales pueden tragárselos." }
  ];

  /* ---------- Personajes (fotos y textos de js/contenido.js) ---------- */
  const CORTO = { guardian: "Guardián", rastaman: "Rastamán", pulpo: "Pulpo", pina: "Piña", abuelo: "Abuelo" };
  const DICHO = { guardian: "El Guardián", rastaman: "Rastamán", pulpo: "El Pulpo", pina: "El Guerrero de Piña", abuelo: "El Abuelo" };
  const ACIERTO = ["¡Muy bien!", "¡Genial!", "¡Eso es!", "¡Bravo, guerrero!", "¡Perfecto!", "¡Qué ojo!"];
  const PERSONAJES = (window.PERSONAJES || []).map(p => ({ ...p, foto: "../" + p.foto, corto: CORTO[p.id] || p.nombre, dicho: DICHO[p.id] || p.nombre }));

  /* ---------- Escenario (dibujos de la cala) ---------- */
  const svgUrl = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  // Acantilados blancos con pinos, como en Macarella
  const ACANT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 200" preserveAspectRatio="none" width="600" height="200">
    <path d="M0 200 L0 70 Q40 50 90 62 Q130 40 170 58 L190 200 Z" fill="#e8dcc0"/>
    <path d="M0 200 L0 110 Q60 100 120 120 L150 200 Z" fill="#d8c8a6"/>
    <path d="M0 74 Q20 30 60 40 Q90 20 120 44 Q150 30 176 60 Q120 72 80 66 Q40 70 0 80 Z" fill="#3e7a3a"/>
    <path d="M330 200 L350 80 Q400 54 460 66 Q520 48 600 70 L600 200 Z" fill="#efe4cb"/>
    <path d="M360 200 L380 130 Q450 112 520 130 Q560 120 600 132 L600 200 Z" fill="#dacba9"/>
    <path d="M346 86 Q370 40 420 50 Q460 26 500 52 Q540 34 600 60 L600 76 Q520 60 470 70 Q410 62 346 92 Z" fill="#2f6b30"/>
    <path d="M190 200 L200 150 Q260 140 320 150 L340 200 Z" fill="#cdb995"/>
    <path d="M196 156 Q240 126 280 140 Q310 128 334 152 Z" fill="#4f8a44"/>
  </svg>`;
  const OLAS = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 40" width="220" height="40"><path d="M0 20 q27 -10 55 0 t55 0 t55 0 t55 0" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/></svg>`;
  const ORILLA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 40" preserveAspectRatio="none" width="300" height="40">
    <rect width="300" height="40" fill="#e2cc9c"/><path d="M0 8 q25 10 50 2 t50 2 t50 -2 t50 4 t50 -2 t50 0 V0 H0 Z" fill="#fff" opacity=".9"/>
    <path d="M0 26 q40 6 80 0 t80 0 t80 0 t60 0" stroke="#ccb17d" stroke-width="2" fill="none"/></svg>`;
  const ARENA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
    <g fill="#e3cc9c"><circle cx="20" cy="30" r="2"/><circle cx="120" cy="18" r="1.5"/><circle cx="200" cy="60" r="2.2"/><circle cx="60" cy="110" r="1.6"/><circle cx="160" cy="140" r="2"/><circle cx="30" cy="200" r="2"/><circle cx="220" cy="210" r="1.6"/><circle cx="110" cy="190" r="2.4"/></g>
    <g fill="#fff3d6"><circle cx="80" cy="60" r="1.6"/><circle cx="180" cy="100" r="1.4"/><circle cx="140" cy="230" r="1.6"/><circle cx="10" cy="150" r="1.4"/></g>
    <path d="M150 50 q10 -6 20 0" stroke="#e0c690" stroke-width="2" fill="none"/><path d="M40 160 q12 -6 24 0" stroke="#e0c690" stroke-width="2" fill="none"/></svg>`;

  const $ = s => document.querySelector(s);
  const capaAcant = $(".acantilados"), capaOrilla = $(".orilla"), capaArena = $(".arena");
  capaAcant.style.backgroundImage = svgUrl(ACANT);
  capaOrilla.style.backgroundImage = svgUrl(ORILLA);
  capaArena.style.backgroundImage = svgUrl(ARENA);
  $(".mar").style.setProperty("--olas", svgUrl(OLAS));

  /* ---------- Sonidos sencillos (sin archivos) ---------- */
  let sonido = localStorage.getItem("guerreros-sonido") !== "off";
  let ctx = null;
  function tono(notas) {
    if (!sonido) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      let t = ctx.currentTime;
      notas.forEach(([f, d]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "triangle"; o.frequency.value = f;
        g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
        o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + d);
        t += d * 0.8;
      });
    } catch (e) { /* sin sonido */ }
  }
  const sBien = () => tono([[523, .12], [659, .12], [784, .22]]);
  const sMal = () => tono([[330, .18], [262, .3]]);
  const sEncontrar = () => tono([[880, .08], [1175, .12]]);
  const sFin = () => tono([[523, .14], [659, .14], [784, .14], [1047, .35]]);
  function pintarSonido() { $("#sonido").textContent = sonido ? "🔊" : "🔇"; }
  $("#sonido").addEventListener("click", () => {
    sonido = !sonido; localStorage.setItem("guerreros-sonido", sonido ? "on" : "off"); pintarSonido();
  });
  pintarSonido();

  /* ---------- Estado ---------- */
  const heroe = $("#heroe"), objEl = $("#objeto"), bolsaEl = $("#bolsa");
  let elegido = null, ronda = [], idx = 0, puntos = 0, enBolsa = 0, fallos = [];
  let estado = "parado", recorrido = 0, objX = 0, ultimo = 0;

  const barajar = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const azar = a => a[Math.floor(Math.random() * a.length)];

  /* ---------- Pantalla de inicio ---------- */
  const elegir = $("#elegir");
  PERSONAJES.forEach(p => {
    const b = document.createElement("button");
    b.innerHTML = `<img src="${p.foto}" alt=""><span>${p.corto}</span>`;
    b.setAttribute("aria-label", p.nombre);
    b.addEventListener("click", () => {
      elegir.querySelectorAll("button").forEach(x => x.classList.remove("sel"));
      b.classList.add("sel"); elegido = p; $("#jugar").disabled = false;
      $("#heroe img").src = p.foto; tono([[660, .1]]);
    });
    elegir.appendChild(b);
  });
  // Sin selección previa se muestra el Rastamán caminando de fondo
  if (PERSONAJES[1]) $("#heroe img").src = PERSONAJES[1].foto;

  $("#jugar").addEventListener("click", empezar);
  $("#otra").addEventListener("click", empezar);
  $("#cambiar").addEventListener("click", () => mostrar("#inicio"));
  $("#salir").addEventListener("click", () => { estado = "parado"; heroe.classList.remove("andando"); objEl.className = "objeto"; mostrar("#inicio"); });

  function mostrar(sel) {
    ["#inicio", "#final", "#pregunta", "#respuesta"].forEach(s => $(s).hidden = s !== sel);
    $("#hud").hidden = sel === "#inicio" || sel === "#final";
  }

  function empezar() {
    if (!elegido) return;
    const nat = barajar(OBJETOS.filter(o => o.tipo === "natural")).slice(0, POR_PARTIDA / 2);
    const bas = barajar(OBJETOS.filter(o => o.tipo === "basura")).slice(0, POR_PARTIDA / 2);
    ronda = barajar(nat.concat(bas));
    idx = 0; puntos = 0; enBolsa = 0; fallos = [];
    $("#puntos").textContent = 0; bolsaEl.querySelector("b").textContent = 0;
    $("#mini").src = elegido.foto;
    actualizarBarra();
    mostrar(null);
    siguienteObjeto();
  }

  function actualizarBarra() { $("#barra").style.width = (idx / POR_PARTIDA * 100) + "%"; }

  /* ---------- Caminar ---------- */
  function siguienteObjeto() {
    const o = ronda[idx];
    objEl.className = "objeto visible";
    objEl.style.opacity = "";
    objEl.innerHTML = `<svg viewBox="0 0 100 100">${SVG[o.id]}</svg>`;
    objX = $("#app").clientWidth + 40 + Math.random() * 120;
    colocarObjeto();
    andar();
  }

  function colocarObjeto() { objEl.style.transform = `translateX(${objX}px)`; }

  function destino() {
    // El objeto se para justo delante del personaje
    return heroe.offsetLeft + heroe.offsetWidth + 6;
  }

  function andar() {
    estado = "andando"; heroe.className = "heroe andando"; ultimo = performance.now();
    requestAnimationFrame(paso);
  }

  function paso(t) {
    if (estado !== "andando" && estado !== "pasando") return;
    const dt = Math.min(50, t - ultimo); ultimo = t;
    const v = 0.16 * dt;              // velocidad en px por ms
    recorrido += v;
    capaAcant.style.backgroundPositionX = (-recorrido * 0.15) + "px";
    capaOrilla.style.backgroundPositionX = (-recorrido * 0.6) + "px";
    capaArena.style.backgroundPositionX = (-recorrido) + "px";
    objX -= v; colocarObjeto();
    if (estado === "andando" && objX <= destino()) {
      objX = destino(); colocarObjeto();
      estado = "parado"; heroe.className = "heroe pensando";
      objEl.classList.add("brilla");
      sEncontrar();
      preguntar();
      return;
    }
    if (estado === "pasando" && objX < -120) {
      // El objeto natural se queda atrás en la playa
      estado = "parado";
      siguienteObjeto();
      return;
    }
    requestAnimationFrame(paso);
  }

  /* ---------- Pregunta y respuesta ---------- */
  function preguntar() {
    const o = ronda[idx];
    $("#nombre-objeto").textContent = o.nombre.charAt(0).toUpperCase() + o.nombre.slice(1);
    mostrar("#pregunta");
  }

  document.querySelectorAll(".opcion").forEach(b => b.addEventListener("click", () => responder(b.dataset.r)));

  function responder(r) {
    if ($("#pregunta").hidden) return;
    const o = ronda[idx];
    const bien = r === o.tipo;
    objEl.classList.remove("brilla");
    const v = $("#veredicto");
    if (bien) {
      puntos++; $("#puntos").textContent = puntos;
      heroe.className = "heroe feliz"; sBien();
      v.textContent = azar(ACIERTO); v.className = "bien";
    } else {
      fallos.push(o);
      heroe.className = "heroe pensando"; sMal();
      if (navigator.vibrate) navigator.vibrate(80);
      v.textContent = o.tipo === "natural" ? "¡Uy! Es natural 🌿" : "¡Uy! Es basura 🗑️";
      v.className = "mal";
    }
    $("#dato").textContent = o.dato;
    // La basura siempre acaba en la bolsa, aunque se haya fallado
    if (o.tipo === "basura") alaBolsa();
    idx++; actualizarBarra();
    $("#seguir").textContent = idx >= POR_PARTIDA ? "Ver resultado 🏆" : "¡Seguir! ▶";
    mostrar("#respuesta");
  }

  function alaBolsa() {
    const a = $("#app").getBoundingClientRect(), b = bolsaEl.getBoundingClientRect(), r = objEl.getBoundingClientRect();
    const dx = b.left - r.left, dy = b.top - r.top;
    objEl.classList.add("a-la-bolsa");
    objEl.style.transform = `translate(${objX + dx}px, ${dy}px) scale(.3)`;
    setTimeout(() => {
      enBolsa++; bolsaEl.querySelector("b").textContent = enBolsa;
      bolsaEl.classList.remove("pop"); void bolsaEl.offsetWidth; bolsaEl.classList.add("pop");
      objEl.className = "objeto";
    }, 650);
  }

  $("#seguir").addEventListener("click", () => {
    mostrar(null);
    if (idx >= POR_PARTIDA) return terminar();
    if (objEl.classList.contains("visible")) {
      // Objeto natural: el guerrero pasa a su lado y lo deja en la playa
      estado = "pasando"; heroe.className = "heroe andando"; ultimo = performance.now();
      requestAnimationFrame(paso);
    } else {
      siguienteObjeto();
    }
  });

  /* ---------- Final ---------- */
  function terminar() {
    estado = "parado"; heroe.className = "heroe feliz"; objEl.className = "objeto";
    let titulo, texto;
    if (puntos === POR_PARTIDA) { titulo = "¡Guerrero de oro!"; texto = `¡Todas bien! ${elegido.dicho} dice: la cala está preciosa gracias a ti.`; }
    else if (puntos >= 7) { titulo = "¡Gran guerrero!"; texto = `${puntos} de ${POR_PARTIDA}. ¡${elegido.dicho} está muy orgulloso de ti!`; }
    else if (puntos >= 4) { titulo = "¡Buen paseo!"; texto = `${puntos} de ${POR_PARTIDA}. Ya sabes un montón. ¿Probamos otra vez?`; }
    else { titulo = "¡Sigue entrenando!"; texto = `${puntos} de ${POR_PARTIDA}. Los guerreros también aprenden poco a poco. ¡Otra vuelta!`; }
    $("#final-titulo").textContent = titulo;
    $("#final-texto").textContent = texto;
    $("#final-foto").innerHTML = `<img src="${elegido.foto}" alt="${elegido.nombre}">`;
    $("#final-estrellas").innerHTML = Array.from({ length: POR_PARTIDA }, (_, i) => `<span class="${i < puntos ? "" : "apagada"}">⭐</span>`).join("");
    $("#final-bolsa").textContent = `🗑️ Has recogido ${enBolsa} ${enBolsa === 1 ? "residuo" : "residuos"} de la playa`;
    sFin();
    mostrar("#final");
  }

  mostrar("#inicio");
})();
