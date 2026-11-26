/* =====================================================================
   U-SAVE HUB — CONFIGURACIÓN COMÚN
   Todas las herramientas leen este archivo. Para cambiar la base de
   datos, la sucursal o los PIN, edita SOLO este archivo y súbelo a GitHub.
   ===================================================================== */
window.HUB = {
  marca: "U-Save",
  socio: "Green Motion",
  sitio: "https://usavepr.github.io/",

  sucursal: {
    codigo: "USV01",              /* código interno de la sucursal; cámbialo si U-Save tiene uno */
    clave: "islaverde",           /* clave que usan la fila y el historial en Firebase */
    nombre: "U-Save Isla Verde",
    lugar: "Isla Verde Mall, Carolina, PR",
    horario: "Lunes a domingo · 8:00 AM – 10:00 PM",
    whatsapp: "",                 /* ej. "17875550000" — pendiente de U-Save */
    coords: [18.4424, -66.0155],  /* PENDIENTE: son de relleno; poner las de la oficina en el Isla Verde Mall */
    aeropuerto: [18.4378, -66.0050] /* PENDIENTE: punto de recogido del shuttle de U-Save en SJU */
  },

  /* PIN guardados como SHA-256. PIN temporales:
       equipo   = 2468
       gerencia = 135790
     Para cambiarlos, pide a Claude el hash SHA-256 del PIN nuevo. */
  pinHash: "a1fb4e703a9ef1fa4936801721ff285a97ac85330856674412e054892afe6972",
  pinHashGerencia: "dec58ab7d7f9fb6bd366cea633274ef3632f8eaa823bf811c14bed255d60e339",

  /* firebaseConfig del proyecto usave-pr-hub (app web "U-Save Hub").
     Si Firebase no conecta, compara apiKey con el de la consola letra por letra. */
  firebase: {
    apiKey: "AIzaSyCxojIWmvUHk7zPj3V2YRk5cTg9ld7foWE",
    authDomain: "usave-pr-hub.firebaseapp.com",
    databaseURL: "https://usave-pr-hub-default-rtdb.firebaseio.com",
    projectId: "usave-pr-hub",
    storageBucket: "usave-pr-hub.firebasestorage.app",
    messagingSenderId: "518831828983",
    appId: "1:518831828983:web:a67e71cdd3ee91893048f2"
  },

  colores: {
    dorado: "#E1C130",   /* U-Save */
    verde: "#A2C62C",    /* Green Motion */
    gris: "#555555",     /* fondo de las dos marcas */
    tinta: "#17181B"     /* texto sobre dorado o verde */
  },

  /* Audios grabados para el U-Save Board (opcional). Sube los mp3 al repo y quita las barras:
  audio: { bienvenida: "audio-bienvenida.mp3", llamado: "audio-llamado.mp3" },
  */

  logos: {
    usave: "logo-usave.png",
    greenmotion: "logo-greenmotion.png",
    greenmotionHorizontal: "logo-greenmotion-horizontal.png"
  }
};
