/**
 * PetVerse beta — registrazione anonima delle interazioni su Google Sheets.
 *
 * Serve quando la beta gira fuori da Claude (per esempio su GitHub Pages), così anche i partner
 * senza account Claude lasciano traccia di come usano l'app.
 *
 * Installazione (la fa chi possiede il foglio, con il proprio account Google):
 * 1. Crea un nuovo Foglio Google, poi Estensioni → Apps Script.
 * 2. Incolla questo file al posto del codice di esempio e salva.
 * 3. Esegui una volta la funzione "prepara" e autorizza (crea il foglio "interazioni" con le intestazioni).
 * 4. Esegui il deployment → Nuovo deployment → tipo "App web":
 *      Esegui come: Me · Chi ha accesso: Chiunque.
 * 5. Copia l URL che finisce con /exec: nel progetto React va in un file .env come VITE_PV_ENDPOINT=URL (nella versione statica in config.js).
 *
 * Ogni riga è un evento: nessun nome, email o dato personale.
 */
const FOGLIO = 'interazioni';
const COLONNE = ['ricevuto', 'sessione', 'dispositivo', 'ora evento', 'tipo', 'nome', 'profilo', 'schermata', 'demo', 'ms', 'valore'];

function prepara() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(FOGLIO) || ss.insertSheet(FOGLIO);
  if (sh.getLastRow() === 0) sh.appendRow(COLONNE);
}

function doPost(e) {
  try {
    const dati = JSON.parse(e.postData.contents || '{}');
    const ev = Array.isArray(dati.ev) ? dati.ev.slice(0, 300) : [];
    if (!ev.length) return ContentService.createTextOutput('vuoto');
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(FOGLIO);
    const ora = new Date();
    const righe = ev.map(x => [ora, String(dati.sid || '').slice(0, 20), String(dati.device || '').slice(0, 10),
      x.ts || '', x.ty || '', String(x.n || '').slice(0, 90), x.r || '', x.v || '', x.d ? 'sì' : 'no', x.ms || '', String(x.val || '').slice(0, 600)]);
    sh.getRange(sh.getLastRow() + 1, 1, righe.length, COLONNE.length).setValues(righe);
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('errore');
  }
}
