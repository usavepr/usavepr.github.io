# U-Save Hub — archivos para GitHub

Versión U-Save y Green Motion del Hub, convertida desde el Hub de SIXT PR (última subida al repo de SIXT: 20 de agosto de 2026).

## Qué hay en esta carpeta

| Archivo | Herramienta |
| --- | --- |
| index.html | Portada del Hub (antes hub.html) |
| config.js | Configuración común: Firebase, sucursal, PIN, colores y logos |
| logo-usave.png, logo-greenmotion.png, logo-greenmotion-horizontal.png | Logos |
| queue-agent.html | Fila y tiempos — agente |
| queue-display.html | U-Save Board, TV vertical (rehecho) |
| shuttle-driver.html | Shuttle — chofer (manifiesto) |
| shuttle-gps.html | Shuttle GPS — chofer |
| shuttle-map.html | Mapa del shuttle — TV |
| shuttle-live.html | Shuttle Tracker — clientes |
| shuttle-welcome.html | Bienvenida en el shuttle |
| hub-health.html | Panel de salud del Hub |
| tom-brief.html | Brief del día (gerencia) |
| forecast.html | Pronóstico de reservas |
| calendario-licencias.html | Calendario de licencias |
| queue-staffing.html | Analizador de personal |
| sales-performance.html | Ventas por agente (cada agente se asigna a U-Save o a Green Motion) |
| upgrade_race.html | Carrera de upgrades |
| review-race.html | Carrera de reseñas |
| fivestar_rescue.html | 5-Star Rescue |

No se incluyeron: N.E.X.O., RPU by Category, la página de onboarding de SIXT (index.html viejo) y el TSD Navigator, porque sus capturas muestran reservas y clientes reales de SIXT. El Navegador sale como "Próximamente" en la portada.

## Antes de subir: editar config.js

1. Pega el `firebaseConfig` del proyecto `usave-pr-hub` en el bloque `firebase`.
2. Cambia los PIN temporales: equipo **2468** y gerencia **135790**. Pide a Claude el hash del PIN nuevo.
3. **Coordenadas:** `coords` y `aeropuerto` todavía tienen las de SIXT como relleno. Hay que poner las de la oficina del Isla Verde Mall y del punto de recogido de U-Save en el aeropuerto antes de usar el mapa y el tracker.
4. WhatsApp de U-Save en `whatsapp`.

## Subir a GitHub

En el repositorio `usavepr.github.io`: **Add file → Upload files**, arrastra todos los archivos de esta carpeta (menos este LEEME, si quieres) y pulsa **Commit changes**.

## Pendiente de U-Save

- Roster de agentes: review-race.html y calendario-licencias.html traen nombres de ejemplo o vacíos.
- Políticas y cargos para shuttle-welcome.html (depósitos, conductor joven, peajes, combustible). Mientras estén vacíos, esas filas no aparecen.
- Minutos promedio por cliente (`AVG_SERVICE_MIN`, hoy 8.5) en queue-agent.html y queue-display.html.
- U-Save usa TSD, así que los lectores de reportes funcionan igual. Falta el código de localidad de U-Save en TSD (el de SIXT era LASJU1) para que forecast.html muestre el nombre de la sucursal en vez del código. Va en `BRANCH_NAMES`, al principio del script de forecast.html.
- Navegador del sistema: las capturas del TSD Navigator de SIXT muestran reservas y clientes reales y documentos de SIXT, así que no se pueden reutilizar. Hay que tomar capturas nuevas en el TSD de U-Save.
- Audios de voz grabados (opcional): el U-Save Board usa campana y la voz del navegador. Si se graban audios, se añaden en config.js como `audio: { bienvenida: "audio-bienvenida.mp3", llamado: "audio-llamado.mp3" }`.
- qr-shuttle.html no estaba en el repo de SIXT; si se necesita, hay que subir la versión de SIXT para convertirla.
