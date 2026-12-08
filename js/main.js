(function () {
  const pjPorId = Object.fromEntries(PERSONAJES.map(p => [p.id, p]));

  // Galería
  const galeria = document.getElementById("galeria");
  VIDEOS.forEach((v, i) => {
    const nombres = (v.personajes || []).map(id => pjPorId[id] ? pjPorId[id].nombre : id).join(" · ");
    const card = document.createElement("button");
    card.className = "video-card";
    card.innerHTML = `
      <div class="thumb" style="background-image:url('${v.portada || ""}')"><span class="play">▶</span></div>
      <div class="info"><h3>${v.titulo}</h3><p>${v.descripcion || ""}</p>
      ${nombres ? `<small>Con: ${nombres}</small>` : ""}</div>`;
    card.addEventListener("click", () => abrir(i));
    galeria.appendChild(card);
  });
  document.getElementById("num-videos").textContent = VIDEOS.length;

  // Personajes
  const cont = document.getElementById("personajes");
  const fichaDlg = document.getElementById("ficha");
  PERSONAJES.forEach(p => {
    const el = document.createElement("article");
    el.className = "pj";
    el.innerHTML = `<img src="${p.foto}" alt="${p.nombre}" loading="lazy">
      <div><span class="rol">${p.subtitulo}</span><h3>${p.nombre}</h3>
      <p>${p.personalidad}</p>
      <p><strong>Misión:</strong> ${p.mision}</p>
      <p class="mat"><strong>Hecho con:</strong> ${p.materiales}</p>
      <blockquote>${p.lema}</blockquote>
      ${p.ficha ? `<button class="ver-ficha">Ver ficha completa</button>` : ""}</div>`;
    const b = el.querySelector(".ver-ficha");
    if (b) b.addEventListener("click", () => {
      fichaDlg.querySelector("img").src = p.ficha;
      fichaDlg.querySelector("img").alt = "Ficha de " + p.nombre;
      fichaDlg.showModal();
    });
    cont.appendChild(el);
  });
  fichaDlg.querySelector(".cerrar").addEventListener("click", () => fichaDlg.close());
  fichaDlg.addEventListener("click", e => { if (e.target === fichaDlg) fichaDlg.close(); });

  // Visor (modal)
  const modal = document.getElementById("visor");
  const player = modal.querySelector("video");
  const titulo = modal.querySelector("h3");
  function abrir(i) {
    const v = VIDEOS[i];
    player.src = v.archivo; player.poster = v.portada || "";
    titulo.textContent = v.titulo;
    modal.showModal(); player.play().catch(() => {});
  }
  function cerrar() { player.pause(); modal.close(); }
  modal.querySelector(".cerrar").addEventListener("click", cerrar);
  modal.addEventListener("click", e => { if (e.target === modal) cerrar(); });
  modal.addEventListener("close", () => player.pause());

  // Botón del vídeo destacado
  document.getElementById("ver-ultimo").addEventListener("click", () => abrir(0));
})();
