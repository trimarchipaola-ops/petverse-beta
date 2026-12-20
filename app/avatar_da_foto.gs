/**
 * PetVerse — AVATAR DALLA FOTO (Google Apps Script)
 *
 * Riceve dalla beta una o più foto del pet (già rimpicciolite e senza dati dello scatto),
 * chiede all'intelligenza artificiale di OpenAI di trasformarle in un avatar Soft Cartoon 3D
 * con sfondo trasparente e restituisce l'immagine. Le foto non vengono salvate da nessuna parte.
 * La chiave di OpenAI resta qui, nelle proprietà dello script: non è mai visibile nell'app.
 *
 * INSTALLAZIONE (una volta sola, circa 10 minuti):
 * 1. Su https://platform.openai.com crea una chiave API (API keys → Create new secret key)
 *    e in Billing → Limits imposta un limite di spesa mensile (per esempio 10 dollari).
 * 2. Su https://script.google.com crea un nuovo progetto, cancella il codice di esempio
 *    e incolla tutto questo file. Salva.
 * 3. Impostazioni del progetto (icona a ingranaggio) → Proprietà dello script → Aggiungi proprietà:
 *      OPENAI_API_KEY      = la chiave del punto 1 (obbligatoria)
 *      MODELLO             = gpt-image-2.5-flare   (facoltativa: è già il valore predefinito)
 *      QUALITA             = medium                (facoltativa: low costa meno ed è più veloce, high costa di più)
 *      LIMITE_GIORNALIERO  = 30                    (facoltativa: avatar massimi al giorno, protegge la spesa)
 * 4. Esegui una volta la funzione «prova» (menu in alto, poi Esegui) e accetta le autorizzazioni:
 *    nel registro deve comparire «Chiave presente: sì».
 * 5. Esegui il deployment → Nuovo deployment → tipo «App web»:
 *      Esegui come: Me      Chi può accedere: Chiunque
 *    Copia l'URL che finisce con /exec.
 * 6. Incolla l'URL nel file config.json della beta su GitHub, alla voce "avatarEndpoint"
 *    (oppure mandalo a chi gestisce la beta). Da quel momento la foto viene trasformata davvero.
 *
 * Se modifichi lo script: Esegui il deployment → Gestisci deployment → matita → Versione: nuova versione.
 */

const MODELLO_PREDEFINITO = 'gpt-image-2.5-flare';
const SPECIE = { cane: 'dog', gatto: 'cat', coniglio: 'rabbit', altro: 'pet' };

function doGet() {
  const key = PropertiesService.getScriptProperties().getProperty('OPENAI_API_KEY');
  return risposta({ ok: true, servizio: 'PetVerse avatar dalla foto', configurato: !!key });
}

function doPost(e) {
  try {
    const req = JSON.parse(e.postData.contents || '{}');
    const props = PropertiesService.getScriptProperties();
    const key = props.getProperty('OPENAI_API_KEY');
    if (!key) return risposta({ ok: false, errore: 'servizio non configurato' });
    if (!req.foto || req.foto.length > 4000000) return risposta({ ok: false, errore: 'foto mancante o troppo grande' });

    // limite giornaliero di avatar, per non superare la spesa prevista
    const oggi = Utilities.formatDate(new Date(), 'Europe/Rome', 'yyyy-MM-dd');
    const max = Number(props.getProperty('LIMITE_GIORNALIERO') || 30);
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    const chiave = 'conteggio_' + oggi;
    const fatti = Number(props.getProperty(chiave) || 0);
    if (fatti >= max) { lock.releaseLock(); return risposta({ ok: false, errore: 'limite' }); }
    props.setProperty(chiave, String(fatti + 1));
    lock.releaseLock();

    const foto = Utilities.newBlob(Utilities.base64Decode(req.foto), 'image/jpeg', 'pet.jpg');
    const r = UrlFetchApp.fetch('https://api.openai.com/v1/images/edits', {
      method: 'post',
      headers: { Authorization: 'Bearer ' + key },
      payload: {
        model: props.getProperty('MODELLO') || MODELLO_PREDEFINITO,
        prompt: prompt(req),
        'image[]': foto,
        size: '1024x1024',
        quality: props.getProperty('QUALITA') || 'medium',
        background: 'transparent',
        output_format: 'png',
        n: '1',
      },
      muteHttpExceptions: true,
    });
    const codice = r.getResponseCode();
    const j = JSON.parse(r.getContentText() || '{}');
    if (codice !== 200 || !j.data || !j.data[0] || !j.data[0].b64_json) {
      const msg = (j.error && j.error.message) || ('errore ' + codice);
      console.error('OpenAI: ' + msg);
      return risposta({ ok: false, errore: codice === 400 && /safety|moderation/i.test(msg) ? 'foto non accettata dal servizio' : 'il servizio di immagini non ha risposto' });
    }
    return risposta({ ok: true, png: j.data[0].b64_json });
  } catch (err) {
    console.error(err);
    return risposta({ ok: false, errore: 'errore dello script' });
  }
}

// Stile dal documento 01 di Olimpia (Brand & Avatar Design Guidelines): Soft Cartoon 3D.
function prompt(req) {
  const animale = SPECIE[req.specie] || 'pet';
  const razza = req.razza && !/altra razza|altro|meticcio/i.test(req.razza) ? ' (' + req.razza + ')' : '';
  const n = Number(req.n || 1);
  const foto = n > 1
    ? 'The reference image is a collage of ' + n + ' photos of the SAME ' + animale + ' from different angles (standing, sitting, profile). '
    : 'The reference image is a photo of a ' + animale + '. ';
  return foto +
    'Turn this exact animal' + razza + ' into a single "Soft Cartoon 3D" avatar for a pet-care app. ' +
    'Keep the individual traits of this specific animal so the owner recognizes it: coat colours and markings, mask, ear shape and position, muzzle, eye colour, body proportions and tail. ' +
    'Style: cute but not childish, high-quality 3D render, soft plush fur with fine strands, large expressive eyes, gentle studio lighting with a subtle violet rim light. ' +
    'Pose: full body, standing, three-quarter front view, looking at the viewer, calm and friendly expression, the whole animal centred and fully visible with a little margin. ' +
    'No people, no hands, no collar or accessories, no text, no logo, no floor or scenery, no shadow box. Transparent background.';
}

function risposta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Controllo rapido dopo l'installazione (punto 4).
function prova() {
  const key = PropertiesService.getScriptProperties().getProperty('OPENAI_API_KEY');
  console.log('Chiave presente: ' + (key ? 'sì' : 'NO, aggiungi OPENAI_API_KEY nelle proprietà dello script'));
  if (!key) return;
  const r = UrlFetchApp.fetch('https://api.openai.com/v1/models', { headers: { Authorization: 'Bearer ' + key }, muteHttpExceptions: true });
  console.log('Collegamento a OpenAI: ' + (r.getResponseCode() === 200 ? 'riuscito' : 'non riuscito (' + r.getResponseCode() + ')'));
}
