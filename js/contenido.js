/* =========================================================
   CONTENIDO DE LA WEB — aquí es donde se añaden cosas.
   Para subir un vídeo nuevo:
     1. Copia el .mp4 en la carpeta /videos (y, si quieres, una imagen .jpg de portada).
     2. Añade un bloque { ... } al principio de la lista VIDEOS.
   Para añadir un personaje: añade un bloque a PERSONAJES y su foto en /img.
   ========================================================= */

window.VIDEOS = [
  {
    archivo: "videos/guerreros-02.mp4",
    portada: "videos/guerreros-02.jpg",
    titulo: "El rescate de la tortuga",   // PROVISIONAL
    descripcion: "El Guardián de las Alturas ve una tortuga atrapada en una red. Todo el equipo se lanza al agua para liberarla y devolverla a la pradera.", // PROVISIONAL
    personajes: ["guardian", "abuelo", "rastaman", "pina", "pulpo"],
    fecha: "2026-12"
  },
  {
    archivo: "videos/guerreros-01.mp4",
    portada: "videos/guerreros-01.jpg",
    titulo: "Los guardianes de la pradera",   // PROVISIONAL
    descripcion: "Un velero fondea sobre la posidonia y los guerreros bajan al fondo a defenderla de la cadena del ancla.", // PROVISIONAL
    personajes: ["guardian", "rastaman", "pina"],   // SUPUESTO: confirmar quién sale en el vídeo
    fecha: "2026-12"
  }
  // , { archivo: "videos/guerreros-02.mp4", portada: "videos/guerreros-02.jpg", titulo: "...", descripcion: "...", personajes: ["aguila"], fecha: "2027-01" }
];

/* Fichas de Lucas. Textos copiados de sus "cuadrículas" (img/fichas). */
window.PERSONAJES = [
  {
    id: "guardian",
    nombre: "El Guardián de las Alturas",
    subtitulo: "Vigilante del cielo y protector del Mediterráneo",
    foto: "img/pj-guardian.jpg",
    ficha: "img/fichas/guardian.jpg",
    personalidad: "Es los ojos de Los Guerreros del Mediterráneo. Su gran visión le permite ver desde las alturas lo que está en peligro en el mar y la costa.",
    mision: "Desde el cielo recorre el mar y la costa para localizar y avisar de anclas fondeadas en la posidonia, plásticos, redes abandonadas y animales en peligro.",
    materiales: "Nácar (alas), esponja de mar (cuello), algas (cabeza), cráneo y patas de halcón, fibras marinas (cuerpo).",
    lema: "«Desde las alturas veo el peligro. Desde el cielo doy la alarma. Ninguna amenaza para el Mediterráneo pasará desapercibida.»"
  },
  {
    id: "rastaman",
    nombre: "Rastamán",
    subtitulo: "El guerrero de las praderas marinas",
    foto: "img/pj-rastaman.jpg",
    ficha: "img/fichas/rastaman.jpg",
    personalidad: "Valiente, noble, solidario y siempre dispuesto a ayudar a sus compañeros.",
    mision: "Proteger las praderas de posidonia, colaborar en la liberación de anclas, retirar redes de pesca abandonadas y combatir la contaminación del Mediterráneo.",
    materiales: "Cuerpo de bolas de posidonia, pelo y ropa de esponja de mar, ojos de chirla, nariz de piedra, boca de caracola y lanza de madera con punta de caracola.",
    lema: "«Mis raíces son del mar, mi fuerza nace de protegerlo.»"
  },
  {
    id: "pulpo",
    nombre: "El Pulpo",
    subtitulo: "Recolector de microplásticos",
    foto: "img/pj-pulpo.jpg",
    ficha: "img/fichas/pulpo.jpg",
    personalidad: "Un gran aliado dentro del mar: inteligente, veloz y capaz de hacer varias tareas a la vez.",
    mision: "Limpiar los fondos marinos, recoger microplásticos, tapones, hilos de pesca y otros residuos que amenazan la vida marina, protegiendo la posidonia y la fauna del Mediterráneo.",
    materiales: "Cabeza de bola de posidonia, ocho tentáculos de cuerda azul con posidonia, ojos de caracola y corona de concha marina.",
    lema: "«Ocho tentáculos por un mar más limpio.»"
  },
  {
    id: "pina",
    nombre: "El Guerrero de la Armadura de Piña",
    subtitulo: "Guardián de dunas y pinares",
    foto: "img/pj-pina.jpg",
    ficha: "img/fichas/pina.jpg",
    personalidad: "Valiente, fuerte, trabajador e incansable. Respeta y cuida la naturaleza.",
    mision: "Proteger los médanos y los pinares de la costa de Menorca. Recorre las dunas buscando colillas, tapones, bolsas de plástico y otros residuos.",
    materiales: "Cuerpo de posidonia, pelo de rastas de esponja de mar, nariz de piedra, armadura de piña y hacha de piedra.",
    lema: "«Cada colilla que recojo, cada plástico que retiro, es un pequeño paso para mantener viva nuestra isla.»"
  },
  {
    id: "abuelo",
    nombre: "El Abuelo",
    subtitulo: "El gran sabio del equipo",
    foto: "img/pj-abuelo.jpg",
    ficha: "img/fichas/abuelo.jpg",
    personalidad: "Sabio, observador, paciente, protector y gran estratega.",
    mision: "Recorre las playas y costas de Menorca localizando cuerdas, bidones, redes a la deriva y residuos. Cuando detecta un problema, reúne a los Guerreros y organiza el operativo.",
    materiales: "Cuerpo de bolas de posidonia, chaleco de hojas de palmera, nariz de piedra y bastón de rama con una caracola.",
    lema: "«El Mediterráneo nos ha dado la vida. Nuestra misión es protegerla.»"
  }
];
