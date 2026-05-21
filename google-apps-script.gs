/*
 * ══════════════════════════════════════════════════════════════════
 *  GOOGLE APPS SCRIPT – Registro de aceptaciones
 *  Mar Azul Suites Apart Boutique – Sorteo Reseña Google
 * ══════════════════════════════════════════════════════════════════
 *
 *  PASOS PARA CONFIGURAR (una sola vez):
 *
 *  1. Creá una hoja de Google Sheets nueva en:
 *     https://sheets.google.com
 *
 *  2. En el menú superior elegí: Extensiones → Apps Script
 *
 *  3. Borrá el código que aparece por defecto y pegá TODO este archivo.
 *
 *  4. En el menú superior del editor hacé: Ejecutar → crearEncabezados
 *     (te va a pedir permisos la primera vez, aceptá todo)
 *     Esto crea la fila de títulos en la hoja.
 *
 *  5. Para publicar el script:
 *     a. Hacé clic en "Implementar" → "Nueva implementación"
 *     b. Elegí tipo: "Aplicación web"
 *     c. Ejecutar como: "Yo (tu cuenta de Google)"
 *     d. Quién tiene acceso: "Cualquier persona"
 *     e. Hacé clic en "Implementar"
 *     f. Copiá la URL que aparece (es larga, empieza con https://script.google.com/...)
 *
 *  6. Abrí el archivo script.js del proyecto y reemplazá
 *     'PEGAR_URL_APPS_SCRIPT_AQUI' por la URL que copiaste.
 *
 *  ¡Listo! Cada vez que alguien acepte las bases, sus datos
 *  aparecerán automáticamente en la hoja de cálculo.
 * ══════════════════════════════════════════════════════════════════
 */

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data  = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp || new Date().toLocaleString('es-AR'),
      data.mesAnio   || '',
      data.nombre    || '',
      data.email     || '',
      data.ip        || '',
      (data.userAgent || '').substring(0, 250)
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput('Mar Azul Suites – Registro Sorteo activo.');
}

/* Ejecutá esta función UNA SOLA VEZ desde el editor para crear los encabezados */
function crearEncabezados() {
  const sheet   = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const headers = ['Fecha y Hora', 'Mes de Participación', 'Nombre', 'Email', 'IP', 'Dispositivo'];

  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.getRange(1, 1, 1, headers.length)
    .setFontWeight('bold')
    .setBackground('#1b4f72')
    .setFontColor('#ffffff');

  sheet.setFrozenRows(1);
  sheet.setColumnWidth(1, 180);
  sheet.setColumnWidth(2, 160);
  sheet.setColumnWidth(3, 180);
  sheet.setColumnWidth(4, 220);
  sheet.setColumnWidth(5, 130);
  sheet.setColumnWidth(6, 300);

  SpreadsheetApp.getUi().alert('Encabezados creados correctamente.');
}
