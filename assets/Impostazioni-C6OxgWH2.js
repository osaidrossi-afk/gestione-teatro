import{C as e,Fn as t,Fr as n,G as r,Jr as i,Jt as a,Ln as o,Nr as s,Or as c,S as l,Sn as u,Wn as d,_i as f,_n as p,_t as m,at as h,gn as g,hi as _,hn as v,n as y,ui as b,v as x}from"./ui-bKmDkluP.js";import{t as S}from"./smartphone-B7Zjapv7.js";import{b as C,c as w,n as T}from"./store-BhvBa-av.js";import{L as E,N as D,Nt as O,R as k,a as ee,bt as A,et as j,nt as M,st as N,tt as P,z as F}from"./app-cxzhluzl.js";var I={name:`upload`,size:24,node:[[`path`,{d:`M12 3v12`,key:`1x0j5s`}],[`path`,{d:`m17 8-5-5-5 5`,key:`7q97r8`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}]]};I.node;var L=_(I),R=f(),z=`/**
 * Postino del CRM — Teatro Nazionale Firenze
 *
 * Vive nel Gmail teatronazionalefirenze@gmail.com (quello che importa info@ via POP3). Fa questi lavori, tutti senza
 * Claude (continua a funzionare anche quando i crediti finiscono):
 *
 * 1. Ogni 5 minuti manda al CRM i messaggi arrivati dall'ultimo controllo (con 4 ore di margine per i ritardi del POP).
 *    Il CRM tiene SOLO le risposte dei lead e i rimbalzi; tutto il resto lo ignora e non lo salva.
 *
 * 2. Ogni minuto controlla se nel CRM c'è una bozza «da mettere in Gmail» e la crea tra le BOZZE di Gmail, pronta da
 *    inviare anche dal telefono. NON la invia mai.
 *
 * 3. Ogni minuto (dalle 7 alle 23) guarda i messaggi che hai appena INVIATO dal Gmail del teatro: se sono diretti a un
 *    lead, il CRM lo segna «contattato» e fissa il follow-up, e l'app te lo conferma subito. Ogni 15 minuti ripassa tutto
 *    quello inviato dall'ultimo ripasso, per non perdere niente (anche quello che invii di notte).
 *
 * 4. Ogni mattina legge i report DMARC arrivati (allegati compressi che il CRM da solo non apre) e manda al CRM un
 *    riassunto: dice se le email spedite con l'indirizzo del dominio superano i controlli di sicurezza.
 *
 * 5. Ogni 15 minuti rilegge in Gmail, pochi lead alla volta, la conversazione con ciascuno (ultimi 6 mesi): i messaggi che
 *    il CRM non ha ancora (arrivati prima del Postino, archiviati, scritti da un collega con il teatro in copia) entrano
 *    nella scheda del lead e nella sua storia. Così «Prepara messaggio» parte sempre dalla conversazione vera.
 *
 * 6. Ogni 15 minuti legge le conversazioni che il team (Matteo) porta avanti con clienti e agenzie mettendo info@ in copia:
 *    il CRM ne tiene un riassunto (con chi, su cosa, chi deve rispondere) nella sezione «Trattative», e se il cliente è un
 *    lead le aggiunge alla sua storia. Così non serve chiedere a Matteo cosa ha risposto.
 *
 * 7. Ogni notte alle 3 scarica un esportino dei dati del CRM e lo salva su Google Drive, cartella «CRM Teatro —
 *    Backup». Tiene gli ultimi 30 giorni, i più vecchi li cancella da solo.
 *
 * 8. Ogni 15 minuti sposta rimbalzi, avvisi di mancata consegna e report DMARC già letti dal CRM fuori dalla posta in
 *    arrivo, sotto l'etichetta «Sistema (rimbalzi e DMARC)»: non confondono più chi legge la posta.
 *
 * Google limita le operazioni sulla posta di un Gmail personale (circa 20.000 al giorno): ogni giro legge solo il tempo
 * passato dall'ultimo e tutte le conversazioni in una volta sola. Vedi «quota giornaliera di Gmail» più sotto.
 *
 * 10. Manda anche alla funzione «richieste» la stessa posta in arrivo e gli invii: lì restano solo le richieste generiche di
 *     chi non è un lead (clienti, scuole, informazioni, proposte), che nell'app hanno la loro sezione con la risposta pronta.
 *     La prima volta recupera le ultime due settimane.
 *
 * 9. A ogni giro cancella da Gmail le bozze che il CRM ha tolto: quelle sostituite da una risposta riscritta da Claude e
 *    quelle tolte dall'app con «Non inviato, toglilo». Così in Gmail resta solo quella giusta e la vecchia non parte per sbaglio.
 *
 * 11. Ogni 10 minuti legge il calendario del teatro (teatronazionalefirenze@gmail.com, da oggi a 400 giorni) e lo manda alla
 *     pagina «Date del teatro» (date.html): lì regole fisse decidono quali repliche di Behind the Curtain e Voci d'Italia
 *     sono aperte o chiuse, e CiaoFlorence e Cristiano vedono i cambi senza nomi né descrizioni. Se dalla pagina si chiede
 *     l'email di avviso dei cambi, la crea tra le BOZZE (non la invia mai). Non legge la posta: non consuma la quota di Gmail.
 *     Pagina e calendario restano allineati, vince l'ultima modifica: lo stato di un evento cambiato dalla pagina
 *     (confermato / opzione / annullato) viene scritto nel calendario (colore verde / giallo / rosso, prefisso del titolo e
 *     una riga in fondo alla descrizione); se poi qualcuno cambia l'evento nel calendario, vale il calendario.
 *
 * 12. Collegamento con Google (app web): quando una nota lo chiede, l'assistente del gestionale (sul server) legge da
 *     qui un'email intera con i suoi allegati, cerca nella posta, apre i documenti di Drive (Google, Word, PDF) e crea o
 *     aggiorna documenti Google. Si apre solo con la chiave del collegamento, che lo script crea da sé e registra sul
 *     server quando apri una volta il link dell'app web: nessuno la copia. Legge solo su richiesta (il server ha un tetto
 *     al giorno): non consuma la quota di Gmail dei controlli automatici.
 *
 * 13. Ogni 5 minuti allinea il Gmail con la casella Aruba di info@, quella che vedono gli Outlook del teatro e di Palazzo
 *     Borghese (il collegamento con la casella lo fa il server, funzione «allinea-posta»): letta e non letta valgono da tutte
 *     e due le parti, le risposte partite da qui compaiono nella Posta inviata di Outlook, quelle partite da Outlook
 *     arrivano nel CRM e qui prendono l'etichetta «Risposto da Outlook».
 *
 * 14. Ogni 5 minuti mette alle conversazioni in arrivo l'etichetta del loro gruppo (Agenzie, Hotel, CiaoFlorence, Solema,
 *     Fornitori, Richieste generiche...): chi va dove lo decide il database. Non archivia e non segna lette.
 *
 * Questo script invia solo le email per cui nel gestionale è stato premuto «Invia» e NON cancella posta: legge, crea bozze,
 * segna letto e non letto, cancella solo le bozze che il CRM ha tolto e archivia la sola posta di sistema. Su Drive scrive nella cartella di backup e, per il collegamento, crea documenti
 * Google nella cartella «Teatro Nazionale Firenze» e modifica solo documenti e fogli Google di proprietà del teatro
 * (Drive ne tiene la cronologia delle versioni). Non modifica né cancella i file Word e PDF.
 *
 * La chiave la crea lo script stesso al primo avvio (proprietà CHIAVE_POSTINO) e la registra una volta sul
 * CRM: nessuno deve copiarla o incollarla. Il CRM accetta la registrazione solo se è stata aperta a mano.
 *
 * Installazione / aggiornamento: incolla il codice ed esegui «installa» una volta (Google chiede l'autorizzazione:
 * accetta tutto, serve per leggere la posta e creare bozze).
 *
 * Collegamento con Google, la prima volta: Distribuisci → Nuovo deployment → tipo «App web», Esegui come «Me», Chi ha
 * accesso «Chiunque» → Distribuisci, poi apri il link che finisce con /exec: deve dire «Collegamento con Google attivo».
 * Dopo ogni aggiornamento del codice: Distribuisci → Gestisci deployment → matita → Versione «Nuova versione» →
 * Distribuisci (il link resta lo stesso; senza questo passo l'app web continua a usare il codice vecchio).
 * Facoltativo, per leggere i PDF e le foto: Servizi (+) → «Drive API» → Aggiungi.
 */
const INDIRIZZO_CRM = 'https://fcarfyibyhmgpvxdwxvl.supabase.co/functions/v1/agente-ricerca';
const INDIRIZZO_NOTIFICA = 'https://fcarfyibyhmgpvxdwxvl.supabase.co/functions/v1/notifica';
const INDIRIZZO_RICHIESTE = 'https://fcarfyibyhmgpvxdwxvl.supabase.co/functions/v1/richieste';
const INDIRIZZO_ALLINEA = 'https://fcarfyibyhmgpvxdwxvl.supabase.co/functions/v1/allinea-posta';
const CARTELLA_BACKUP = 'CRM Teatro — Backup';
const GIORNI_DA_TENERE = 30;
// Le bozze partono dall'indirizzo del teatro (alias «Invia come» del Gmail, via SMTP Aruba), non dal Gmail: così il
// destinatario vede il dominio vero e le risposte arrivano in info@ (visibili anche in Outlook). Se l'alias non c'è,
// la bozza nasce dal Gmail come prima.
const MITTENTE = 'info@teatronazionalefirenze.it';
// Cambia a ogni modifica del Postino: l'app la confronta con la sua copia e, se questa è vecchia, chiede di rincollarlo.
const VERSIONE = '2026-12-30.1';
const NOME_MITTENTE = 'Osaid El Debuch – Teatro Nazionale Firenze';
/** Chi manda l'email dal gestionale appare nel mittente con il proprio nome: l'hotel legge lo stesso nome che trova
 *  nella firma (Osaid, 13/12/2026). Senza nome (giri automatici, bozze di Osaid) resta NOME_MITTENTE. */
function nomeMittente(chi) {
  return chi ? String(chi) + ' – Teatro Nazionale Firenze' : NOME_MITTENTE;
}

/** Da eseguire UNA volta (anche di nuovo, dopo un aggiornamento del codice): rimette a posto i controlli
 *  automatici e fa subito un primo giro. */
function installa() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('CHIAVE_POSTINO')) {
    const chiave = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
    const r = UrlFetchApp.fetch(INDIRIZZO_CRM, {
      method: 'post',
      contentType: 'application/json',
      headers: { 'x-postino-chiave': chiave },
      payload: JSON.stringify({ azione: 'registra' }),
      muteHttpExceptions: true,
    });
    if (r.getResponseCode() !== 200) throw new Error('Registrazione rifiutata dal CRM (' + r.getResponseCode() + '): chiedi a Claude di riaprirla');
    props.setProperty('CHIAVE_POSTINO', chiave);
  }
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('controllaPosta').timeBased().everyMinutes(5).create();
  ScriptApp.newTrigger('ogniMinuto').timeBased().everyMinutes(1).create();
  ScriptApp.newTrigger('controllaInviati').timeBased().everyMinutes(15).create();
  ScriptApp.newTrigger('controllaDmarc').timeBased().everyDays(1).atHour(7).create();
  ScriptApp.newTrigger('backupNotturno').timeBased().everyDays(1).atHour(3).create();
  ScriptApp.newTrigger('controllaCalendario').timeBased().everyMinutes(10).create();
  chiavePonte();
  controllaPosta();
  elaboraBozze();
  controllaInviati();
  controllaDmarc();
  controllaCalendario();
}

function chiaveOStop() {
  const chiave = PropertiesService.getScriptProperties().getProperty('CHIAVE_POSTINO');
  if (!chiave) throw new Error('Manca CHIAVE_POSTINO: esegui prima «installa»');
  return chiave;
}

/** Chiama il CRM con la chiave del Postino e restituisce la risposta già letta come JSON. */
/** Le richieste generiche: se la funzione non risponde il resto del Postino va avanti lo stesso (si recupera al giro dopo). */
function chiamaRichieste(azione, resto) {
  try {
    const r = UrlFetchApp.fetch(INDIRIZZO_RICHIESTE, {
      method: 'post',
      contentType: 'application/json',
      headers: { 'x-postino-chiave': chiaveOStop() },
      payload: JSON.stringify(Object.assign({ azione: azione }, resto || {})),
      muteHttpExceptions: true,
    });
    return r.getResponseCode() === 200;
  } catch (e) {
    return false;
  }
}

function chiamaCrm(azione, resto) {
  const corpo = Object.assign({ azione: azione }, resto || {});
  const r = UrlFetchApp.fetch(INDIRIZZO_CRM, {
    method: 'post',
    contentType: 'application/json',
    headers: { 'x-postino-chiave': chiaveOStop() },
    payload: JSON.stringify(corpo),
    muteHttpExceptions: true,
  });
  if (r.getResponseCode() !== 200) throw new Error('CRM ha risposto ' + r.getResponseCode() + ' (' + azione + '): ' + r.getContentText().slice(0, 300));
  return JSON.parse(r.getContentText());
}

// ---------- quota giornaliera di Gmail ----------
// Google concede a un Gmail personale un numero limitato di operazioni sulla posta al giorno (circa 20.000). Il 12/10/2026
// il Postino le ha finite alle 9:37: a ogni giro rileggeva una per una tutte le conversazioni degli ultimi giorni (in arrivo
// ogni 5 minuti, inviati ogni minuto e ogni 15), e da lì in poi né bozze né conferme fino al giorno dopo. Ora ogni ricerca
// guarda solo il tempo passato dall'ultimo giro riuscito (più un margine) e le conversazioni trovate si leggono tutte in una
// volta sola (GmailApp.getMessagesForThreads), non una per una. Se la quota finisce lo stesso, il Postino si ferma mezz'ora
// invece di ritentare ogni minuto, e le bozze rimaste a metà tornano in coda da sole (il CRM le riconsegna dopo 10 minuti).

const PAUSA_QUOTA_MIN = 30;

function quotaFinita(e) {
  return /too many times|troppe volte/i.test(String(e));
}

function inPausa() {
  return Date.now() < Number(PropertiesService.getScriptProperties().getProperty('PAUSA_FINO') || 0);
}

/** Esegue un lavoro del Postino, ma non durante la pausa per quota finita; se la quota finisce adesso, apre la pausa.
 *  Restituisce null se è andato bene, 'pausa' se non si è potuto fare, altrimenti l'errore. */
function giro(lavoro) {
  if (inPausa()) return 'pausa';
  try {
    lavoro();
    return null;
  } catch (e) {
    if (quotaFinita(e)) {
      PropertiesService.getScriptProperties().setProperty('PAUSA_FINO', String(Date.now() + PAUSA_QUOTA_MIN * 60000));
      return 'pausa';
    }
    return e;
  }
}

// Operazioni Gmail fatte in questo giro: si contano per sapere quanto manca al limite (il CRM le somma per giorno).
let OPERAZIONI = 0;
function conta(n) {
  OPERAZIONI += n || 1;
}

/** Fa i lavori di un controllo automatico e poi manda il segnale di vita, anche se qualcosa è andato storto: così l'app
 *  dice subito se il Postino è fermo (e perché), e se resta fermo più di 20 minuti arriva una notifica sul telefono. */
function esegui(nome, lavori) {
  OPERAZIONI = 0;
  let errore = null;
  let pausa = false;
  lavori.forEach(function (lavoro) {
    const r = giro(lavoro);
    if (r === 'pausa') pausa = true;
    else if (r && !errore) errore = r;
  });
  battito(nome, !errore && !pausa, errore);
  if (errore) throw errore;
}

function battito(nome, ok, errore) {
  try {
    const r = UrlFetchApp.fetch(INDIRIZZO_NOTIFICA, {
      method: 'post',
      contentType: 'application/json',
      headers: { 'x-postino-chiave': chiaveOStop() },
      payload: JSON.stringify({
        azione: 'battito',
        lavoro: nome,
        ok: ok,
        errore: errore ? String(errore).slice(0, 300) : null,
        pausa_fino: Number(PropertiesService.getScriptProperties().getProperty('PAUSA_FINO') || 0),
        operazioni: OPERAZIONI,
        versione: VERSIONE,
      }),
      muteHttpExceptions: true,
    });
    // In risposta, le bozze di Gmail che il CRM ha tolto: si cancellano e si conferma.
    if (r.getResponseCode() !== 200) return;
    const daTogliere = JSON.parse(r.getContentText()).da_togliere || [];
    const tolte = togliBozze(daTogliere);
    if (!tolte.length) return;
    UrlFetchApp.fetch(INDIRIZZO_NOTIFICA, {
      method: 'post',
      contentType: 'application/json',
      headers: { 'x-postino-chiave': chiaveOStop() },
      payload: JSON.stringify({ azione: 'bozze_tolte', tolte: tolte }),
      muteHttpExceptions: true,
    });
  } catch (e) { /* il segnale di vita non deve mai fermare il Postino */ }
}

/** Cancella da Gmail le bozze tolte dal CRM. Se una non c'è più (già inviata o cancellata a mano) va bene lo stesso. */
function togliBozze(elenco) {
  const tolte = [];
  elenco.forEach(function (t) {
    let esito = 'tolta';
    try { conta(2); GmailApp.getDraft(t.draft_id).deleteDraft(); } catch (e) {
      if (quotaFinita(e)) return;
      esito = 'non trovata (già inviata o cancellata)';
    }
    tolte.push({ id: t.id, esito: esito });
  });
  return tolte;
}

/** Ricerca in Gmail (conta come una operazione). */
function cerca(ricerca, da, quanti) {
  conta(1);
  return GmailApp.search(ricerca, da, quanti);
}

/** Da quando cercare: dall'ultimo giro riuscito meno un margine, mai più indietro di \`massimoGiorni\`. */
function finestra(chiave, margineMinuti, massimoGiorni) {
  const ultimo = Number(PropertiesService.getScriptProperties().getProperty(chiave) || 0);
  const minimo = Date.now() - massimoGiorni * 86400000;
  return Math.max(minimo, (ultimo || minimo) - margineMinuti * 60000);
}

/** Pezzo di ricerca Gmail «dopo questo momento» (Gmail vuole i secondi). */
function dopo(ms) {
  return ' after:' + Math.floor(ms / 1000);
}

/** Tutti i messaggi delle conversazioni trovate, letti in una volta sola (una operazione invece di una per conversazione). */
function messaggiDi(fili) {
  if (!fili.length) return [];
  conta(1);
  return GmailApp.getMessagesForThreads(fili);
}

/** Gli indirizzi «Invia come» del Gmail: cambiano di rado, si chiedono a Google al massimo ogni 6 ore. */
function alias() {
  const cache = CacheService.getScriptCache();
  const salvati = cache.get('ALIAS');
  if (salvati !== null) return JSON.parse(salvati);
  conta(1);
  const elenco = GmailApp.getAliases().map(function (x) { return x.toLowerCase(); });
  cache.put('ALIAS', JSON.stringify(elenco), 21600);
  return elenco;
}

// ---------- posta in arrivo ----------

function controllaPosta() {
  esegui('posta', [function () {
    const props = PropertiesService.getScriptProperties();
    chiaveOStop();
    const inizio = Date.now();

    // Ultimi messaggi già mandati: così ogni messaggio parte una volta sola.
    const visti = JSON.parse(props.getProperty('VISTI') || '[]');
    const giaVisti = new Set(visti);
    const nuovi = [];
    // Margine di 4 ore: la posta di info@ arriva qui via POP, a volte con ore di ritardo. Al primo giro (o dopo un fermo)
    // si guardano gli ultimi 2 giorni, come prima.
    const fili = cerca('in:inbox' + dopo(finestra('POSTA_DAL', 240, 2)), 0, 100);
    const miei = [(Session.getEffectiveUser().getEmail() || '').toLowerCase(), MITTENTE].filter(function (x) { return x; });
    messaggiDi(fili).forEach(function (messaggi) {
      // Con chi abbiamo scritto in questa conversazione: se rispondono da un altro indirizzo (un collega, la segreteria,
      // un Gmail personale) il server riconosce comunque il lead.
      const filo = [];
      messaggi.forEach(function (m) {
        const da = m.getFrom().toLowerCase();
        if (!miei.some(function (x) { return da.indexOf(x) !== -1; })) return;
        indirizziIn(m.getTo() + ',' + m.getCc()).forEach(function (e) {
          if (miei.indexOf(e) === -1 && filo.indexOf(e) === -1 && filo.length < 10) filo.push(e);
        });
      });
      messaggi.forEach(function (m) {
        const id = m.getId();
        if (giaVisti.has(id) || m.isDraft()) return;
        nuovi.push({
          id: id,
          da: m.getFrom(),
          a: indirizziIn(m.getTo()),
          cc: indirizziIn(m.getCc()),
          filo: filo,
          oggetto: m.getSubject(),
          data: m.getDate().toISOString(),
          anteprima: m.getPlainBody().slice(0, 6000),
        });
      });
    });

    for (let i = 0; i < nuovi.length; i += 50) {
      const lotto = nuovi.slice(i, i + 50);
      chiamaCrm('posta', { messaggi: lotto });
      chiamaRichieste('posta', { messaggi: lotto });
      lotto.forEach(function (m) { visti.push(m.id); });
    }
    props.setProperty('VISTI', JSON.stringify(visti.slice(-400)));
    props.setProperty('POSTA_DAL', String(inizio));
    recuperaRichieste();
  }, allineaOutlook, smistaPosta]);
}

/** Una volta sola: le richieste generiche delle ultime due settimane, e i nostri invii, così le già risposte non restano aperte. */
function recuperaRichieste() {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty('RICHIESTE_RECUPERATE')) return;
  const arrivati = [];
  messaggiDi(cerca('in:inbox newer_than:14d', 0, 100)).forEach(function (messaggi) {
    messaggi.forEach(function (m) {
      if (m.isDraft()) return;
      arrivati.push({
        id: m.getId(), da: m.getFrom(), a: indirizziIn(m.getTo()), cc: indirizziIn(m.getCc()), filo: [],
        oggetto: m.getSubject(), data: m.getDate().toISOString(), anteprima: m.getPlainBody().slice(0, 6000),
      });
    });
  });
  const miei = [(Session.getEffectiveUser().getEmail() || '').toLowerCase()].concat(alias()).filter(function (x) { return x; });
  const spediti = [];
  messaggiDi(cerca('in:sent newer_than:14d', 0, 100)).forEach(function (messaggi) {
    messaggi.forEach(function (m) {
      const da = m.getFrom().toLowerCase();
      if (m.isDraft() || (miei.length && !miei.some(function (x) { return da.indexOf(x) !== -1; }))) return;
      spediti.push({ id: m.getId(), a: indirizziIn(m.getTo() + ',' + m.getCc()), oggetto: m.getSubject(), data: m.getDate().toISOString() });
    });
  });
  let ok = true;
  for (let i = 0; i < arrivati.length; i += 50) ok = chiamaRichieste('posta', { messaggi: arrivati.slice(i, i + 50) }) && ok;
  for (let i = 0; i < spediti.length; i += 50) ok = chiamaRichieste('inviati', { messaggi: spediti.slice(i, i + 50) }) && ok;
  if (ok) props.setProperty('RICHIESTE_RECUPERATE', String(Date.now()));
}

// ---------- Outlook e Gmail allineati ----------

const ETICHETTA_OUTLOOK = 'Risposto da Outlook';

/** Un giro di allineamento. Se il server non risponde non si perde niente: si riparte da dove si era rimasti. */
function allineaOutlook() {
  const props = PropertiesService.getScriptProperties();
  // Lucchetto proprio: quello dello script serve alle bozze, che non devono aspettare questo.
  const lock = LockService.getUserLock();
  if (!lock.tryLock(1000)) return;
  try {
    // Finché l'allineamento è spento si chiede solo se è stato acceso, senza leggere la posta.
    if (props.getProperty('ALLINEA') !== '1') {
      if (chiamaAllinea({ sonda: true }).spento) return;
      props.setProperty('ALLINEA', '1');
    }
    const inizio = Date.now();
    const nuovi = nuoviPerOutlook(props);
    const spediti = speditiPerOutlook(props);
    // Chi non è in questo elenco è letto. Se i non letti fossero troppi l'elenco è incompleto, e il server lo sa.
    const filiNonLetti = cerca('is:unread newer_than:8d -in:spam -in:trash', 0, 200);
    const nonLetti = [];
    messaggiDi(filiNonLetti).forEach(function (messaggi) {
      messaggi.forEach(function (m) { if (m.isUnread()) nonLetti.push(m.getId()); });
    });
    const r = chiamaAllinea({
      nuovi: nuovi.messaggi, spediti: spediti.messaggi, non_letti: nonLetti, completo: filiNonLetti.length < 200,
      etichettati: JSON.parse(props.getProperty('ALLINEA_ETICHETTATI') || '[]'),
    });
    if (r.spento) { props.deleteProperty('ALLINEA'); return; }
    props.deleteProperty('ALLINEA_ETICHETTATI');
    props.setProperty('ALLINEA_NUOVI', JSON.stringify(nuovi.visti.slice(-400)));
    props.setProperty('ALLINEA_NUOVI_DAL', String(inizio));
    if (r.prova) return; // solo una prova: niente da cambiare, e gli invii si rimandano quando sarà acceso
    const copiati = JSON.parse(props.getProperty('ALLINEA_SPEDITI') || '[]').concat(spediti.ids);
    props.setProperty('ALLINEA_SPEDITI', JSON.stringify(copiati.slice(-400)));
    if (!spediti.restano) props.setProperty('ALLINEA_SPEDITI_DAL', String(inizio));

    segnaMessaggi(r.leggi, function (m) { GmailApp.markMessagesRead(m); });
    segnaMessaggi(r.non_letti, function (m) { GmailApp.markMessagesUnread(m); });
    const risposti = (r.risposti || []).slice(0, 50);
    if (risposti.length) {
      const etichetta = GmailApp.getUserLabelByName(ETICHETTA_OUTLOOK) || GmailApp.createLabel(ETICHETTA_OUTLOOK);
      const fili = messaggiDaId(risposti).map(function (m) { return m.getThread(); });
      if (fili.length) { conta(fili.length + 1); etichetta.addToThreads(fili); }
      props.setProperty('ALLINEA_ETICHETTATI', JSON.stringify(risposti));
    }
  } catch (e) {
    // Un guasto qui non è un guasto del Postino: l'avviso lo dà il Cruscotto (controlla_allineamento_posta). La quota sì.
    if (quotaFinita(e)) throw e;
    console.error(e);
  } finally {
    lock.releaseLock();
  }
}

function chiamaAllinea(dati) {
  const r = UrlFetchApp.fetch(INDIRIZZO_ALLINEA, {
    method: 'post',
    contentType: 'application/json',
    headers: { 'x-postino-chiave': chiaveOStop() },
    payload: JSON.stringify(Object.assign({ azione: 'giro' }, dati)),
    muteHttpExceptions: true,
  });
  if (r.getResponseCode() !== 200) throw new Error('Allineamento con Outlook (' + r.getResponseCode() + '): ' + r.getContentText().slice(0, 200));
  return JSON.parse(r.getContentText());
}

function messaggiDaId(ids) {
  const trovati = [];
  (ids || []).forEach(function (id) {
    try { conta(1); trovati.push(GmailApp.getMessageById(id)); } catch (e) { if (quotaFinita(e)) throw e; /* cancellato nel frattempo */ }
  });
  return trovati.filter(function (m) { return m; });
}

/** Al massimo 100 per giro (è il limite di Google): il resto lo richiede il server al giro dopo. */
function segnaMessaggi(ids, fai) {
  const messaggi = messaggiDaId((ids || []).slice(0, 100));
  if (messaggi.length) { conta(1); fai(messaggi); }
}

/** I messaggi arrivati nel Gmail, con il loro identificativo universale: è quello che li fa ritrovare nella casella Aruba.
 *  La prima volta si guardano gli ultimi 7 giorni. */
function nuoviPerOutlook(props) {
  const visti = JSON.parse(props.getProperty('ALLINEA_NUOVI') || '[]');
  const giaVisti = new Set(visti);
  const messaggi = [];
  messaggiDi(cerca('-in:sent -in:drafts -in:spam -in:trash' + dopo(finestra('ALLINEA_NUOVI_DAL', 60, 7)), 0, 200)).forEach(function (tutti) {
    tutti.forEach(function (m) {
      const id = m.getId();
      if (giaVisti.has(id) || m.isDraft() || m.getDate().getTime() < Date.now() - 7 * 86400000) return;
      if (m.getFrom().toLowerCase().indexOf(MITTENTE) !== -1) return; // i nostri invii
      conta(1);
      messaggi.push({ id: id, message_id: m.getHeader('Message-ID'), data: m.getDate().toISOString() });
      visti.push(id);
    });
  });
  return { messaggi: messaggi, visti: visti };
}

/** Le email partite dal Gmail come info@, da copiare nella Posta inviata di Outlook: 15 per giro. */
function speditiPerOutlook(props) {
  const gia = new Set(JSON.parse(props.getProperty('ALLINEA_SPEDITI') || '[]'));
  const candidati = [];
  messaggiDi(cerca('in:sent' + dopo(finestra('ALLINEA_SPEDITI_DAL', 60, 1)), 0, 100)).forEach(function (tutti) {
    tutti.forEach(function (m) {
      if (gia.has(m.getId()) || m.isDraft() || m.getDate().getTime() < Date.now() - 2 * 86400000) return;
      if (m.getFrom().toLowerCase().indexOf(MITTENTE) !== -1) candidati.push(m);
    });
  });
  const ora = candidati.slice(0, 15);
  return {
    restano: candidati.length > ora.length,
    ids: ora.map(function (m) { return m.getId(); }),
    messaggi: ora.map(function (m) {
      conta(3);
      return {
        message_id: m.getHeader('Message-ID'), risposta_a: m.getHeader('In-Reply-To'), da: m.getFrom(), a: m.getTo(), cc: m.getCc(),
        oggetto: m.getSubject(), data: m.getDate().toISOString(), testo: m.getPlainBody().slice(0, 200000),
        html: m.getBody().length <= 500000 ? m.getBody() : null,
        allegati: m.getAttachments({ includeInlineImages: false }).map(function (a) { return a.getName(); }),
      };
    }),
  };
}

// ---------- bozze Gmail ----------

/** Ogni minuto, di giorno: crea le bozze in coda e controlla gli invii appena fatti (conferma quasi immediata
 *  nell'app). Di notte si ferma per non consumare la quota giornaliera di Google; il ripasso ogni 15 minuti resta. */
function ogniMinuto() {
  const ora = Number(Utilities.formatDate(new Date(), 'Europe/Rome', 'H'));
  if (ora < 7 || ora >= 23) return;
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return; // un altro giro è ancora in corso
  try {
    esegui('minuto', [creaBozzeInCoda, function () {
      // Dall'ultimo controllo veloce riuscito, con 10 minuti di margine (al massimo l'ultima ora).
      const inizio = Date.now();
      inviatiDa('in:sent' + dopo(finestra('INVIATI_VELOCE_DAL', 10, 1 / 24)));
      PropertiesService.getScriptProperties().setProperty('INVIATI_VELOCE_DAL', String(inizio));
    }]);
  } finally {
    lock.releaseLock();
  }
}

/** Le bozze «in coda» nel CRM diventano vere bozze di Gmail. Mai inviate. (Si può anche eseguire a mano.) */
function elaboraBozze() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    esegui('bozze', [creaBozzeInCoda]);
  } finally {
    lock.releaseLock();
  }
}

/** Vero se nel Gmail è attivo «Invia come» info@teatronazionalefirenze.it. */
function aliasTeatro() {
  return alias().indexOf(MITTENTE) !== -1;
}

function creaBozzeInCoda() {
  const coda = (chiamaCrm('bozze_in_coda').bozze) || [];
  if (!coda.length) return;
  const fatte = [];
  const errori = [];
  const daTeatro = aliasTeatro();
  let finita = null;
  coda.forEach(function (b) {
    // Quota finita: le bozze rimaste non si segnano come errore, restano «in creazione» e il CRM le rimette in coda.
    if (finita) return;
    try {
      const opzioni = b.html ? { htmlBody: b.html } : {};
      if (daTeatro) { opzioni.from = MITTENTE; opzioni.name = nomeMittente(b.mittente_nome); }
      let bozza = null;
      // Risposta a un messaggio ricevuto: la bozza nasce dentro la stessa conversazione.
      if (b.rispondi_a) {
        try { conta(2); bozza = GmailApp.getMessageById(b.rispondi_a).createDraftReply(b.testo || '', opzioni); } catch (er) {
          if (quotaFinita(er)) throw er;
          bozza = null;
        }
      }
      if (!bozza) { conta(1); bozza = GmailApp.createDraft(b.a, b.oggetto || '', b.testo || '', opzioni); }
      // «Invia» premuto nel gestionale (13/12/2026): parte subito. Se la spedizione fallisce la bozza resta in Gmail
      // e il gestionale mostra l'errore: non si riprova da soli, per non mandarla due volte.
      if (b.invia) { conta(1); bozza.send(); fatte.push({ id: b.id, inviata: true }); }
      else fatte.push({ id: b.id, draft_id: bozza.getId() });
    } catch (e) {
      if (quotaFinita(e)) finita = e;
      else errori.push({ id: b.id, errore: String(e).slice(0, 280) });
    }
  });
  if (fatte.length || errori.length) chiamaCrm('bozze_fatte', { fatte: fatte, errori: errori });
  if (finita) throw finita;
}

// ---------- messaggi inviati ----------

function indirizziIn(testo) {
  return (String(testo || '').match(/[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+/g) || []).map(function (e) { return e.toLowerCase(); });
}

/** Ogni 15 minuti: ripasso degli invii (anche quelli fatti di notte, quando il controllo veloce dorme), poi le
 *  conversazioni dei lead, quelle del team e la posta di sistema. */
function controllaInviati() {
  esegui('ripasso', [ripassoInviati, rileggiConversazioni, rileggiTeam, riordinaSistema]);
}

function ripassoInviati() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return;
  try {
    // Dall'ultimo ripasso riuscito con un'ora di margine; al primo giro (o dopo un fermo) gli ultimi 3 giorni.
    const inizio = Date.now();
    inviatiDa('in:sent' + dopo(finestra('INVIATI_DAL', 60, 3)));
    PropertiesService.getScriptProperties().setProperty('INVIATI_DAL', String(inizio));
  } finally {
    lock.releaseLock();
  }
}

/** Le trattative del team: conversazioni in cui scrive Matteo (o in cui gli scrivono), con info@ in copia. La prima volta
 *  legge gli ultimi due mesi, 40 conversazioni per giro; poi solo quelle degli ultimi giorni che hanno messaggi nuovi. */
function rileggiTeam() {
  const props = PropertiesService.getScriptProperties();
  // Una tantum (30/11/2026): le conversazioni solo nostre (con Matteo, Giacomo, Palazzo Borghese) il server prima le scartava e il
  // Postino le dava per già viste. Si ricomincia da capo: ultimo bimestre, 40 conversazioni per giro.
  if (props.getProperty('TEAM_INTERNE') !== '1') {
    props.setProperty('TEAM_VISTI', '{}');
    props.setProperty('TEAM_DA', '0');
    props.setProperty('TEAM_INTERNE', '1');
  }
  const cosa = chiamaCrm('team_da_leggere');
  if (!cosa.ricerca) return;
  const PASSO = 40;
  const da = Number(props.getProperty('TEAM_DA') || 0);
  const visti = JSON.parse(props.getProperty('TEAM_VISTI') || '{}');
  const fili = cerca(cosa.ricerca, da, PASSO);
  const pacchi = [];
  messaggiDi(fili).forEach(function (tutti, i) {
    const veri = tutti.filter(function (m) { return !m.isDraft(); });
    if (!veri.length) return;
    const ultimo = veri[veri.length - 1].getDate().getTime();
    const id = fili[i].getId();
    if (visti[id] === ultimo) return; // niente di nuovo in questa conversazione
    const messaggi = veri.slice(-30).map(function (m) {
      return {
        id: m.getId(),
        da: m.getFrom(),
        a: indirizziIn(m.getTo()),
        cc: indirizziIn(m.getCc()),
        oggetto: m.getSubject(),
        data: m.getDate().toISOString(),
        corpo: m.getPlainBody().slice(0, 2500),
      };
    });
    pacchi.push({ id: id, totale: tutti.length, messaggi: messaggi, ultimo: ultimo });
  });
  const finito = fili.length < PASSO || da + PASSO >= (cosa.massimo || 300);
  for (let i = 0; i < pacchi.length; i += 20) {
    const lotto = pacchi.slice(i, i + 20);
    chiamaCrm('team', { fili: lotto, fine: finito && i + 20 >= pacchi.length });
    lotto.forEach(function (f) { visti[f.id] = f.ultimo; });
  }
  if (!pacchi.length && finito) chiamaCrm('team', { fili: [], fine: true });
  props.setProperty('TEAM_DA', finito ? '0' : String(da + PASSO));
  // Si ricordano solo le 150 conversazioni più recenti (una proprietà tiene al massimo 9 KB).
  const tenuti = Object.keys(visti).sort(function (x, y) { return visti[y] - visti[x]; }).slice(0, 150);
  const piccolo = {};
  tenuti.forEach(function (k) { piccolo[k] = visti[k]; });
  props.setProperty('TEAM_VISTI', JSON.stringify(piccolo));
}

/** Rete di sicurezza: il CRM indica quali lead rileggere (al massimo 15 per volta; quelli in conversazione ogni giorno,
 *  gli altri ogni settimana) e la ricerca da fare; qui si raccolgono i messaggi e il CRM tiene solo quello che manca.
 *  Si può anche eseguire a mano. */
function rileggiConversazioni() {
  const daLeggere = (chiamaCrm('conversazioni_da_leggere').leads) || [];
  if (!daLeggere.length) return;
  // Una ricerca per lead, poi tutte le conversazioni trovate lette in una volta sola.
  const filiPerLead = daLeggere.map(function (l) { return cerca(l.ricerca, 0, 15); });
  const tutti = messaggiDi([].concat.apply([], filiPerLead));
  let k = 0;
  const letture = daLeggere.map(function (l, i) {
    const messaggi = [];
    filiPerLead[i].forEach(function () {
      tutti[k++].forEach(function (m) {
        if (m.isDraft() || messaggi.length >= 80) return;
        messaggi.push({
          id: m.getId(),
          da: m.getFrom(),
          a: indirizziIn(m.getTo() + ',' + m.getCc()),
          oggetto: m.getSubject(),
          data: m.getDate().toISOString(),
          corpo: m.getPlainBody().slice(0, 3000),
        });
      });
    });
    return { lead_id: l.id, messaggi: messaggi };
  });
  chiamaCrm('conversazioni', { letture: letture });
}

/** I messaggi inviati dal Gmail del teatro verso i lead diventano «contatto fatto» nel CRM. */
function inviatiDa(ricerca) {
  const props = PropertiesService.getScriptProperties();
  chiaveOStop();
  // Anche i messaggi spediti da Gmail «come» info@ (alias) sono nostri.
  const miei = [(Session.getEffectiveUser().getEmail() || '').toLowerCase()].concat(alias()).filter(function (x) { return x; });
  const limite = new Date(Date.now() - 3 * 86400000);
  const visti = JSON.parse(props.getProperty('VISTI_INVIATI') || '[]');
  const giaVisti = new Set(visti);
  const nuovi = [];
  messaggiDi(cerca(ricerca, 0, 100)).forEach(function (messaggi) {
    messaggi.forEach(function (m) {
      const id = m.getId();
      if (giaVisti.has(id) || m.isDraft() || m.getDate() < limite) return;
      const da = m.getFrom().toLowerCase();
      if (miei.length && !miei.some(function (x) { return da.indexOf(x) !== -1; })) return; // solo i messaggi spediti da noi
      nuovi.push({
        id: id,
        a: indirizziIn(m.getTo() + ',' + m.getCc()),
        oggetto: m.getSubject(),
        data: m.getDate().toISOString(),
        corpo: m.getPlainBody().slice(0, 4000),
      });
    });
  });
  if (!nuovi.length) return;
  for (let i = 0; i < nuovi.length; i += 50) {
    const lotto = nuovi.slice(i, i + 50);
    chiamaCrm('inviati', { messaggi: lotto });
    chiamaRichieste('inviati', { messaggi: lotto });
    lotto.forEach(function (m) { visti.push(m.id); });
  }
  // Una proprietà di Apps Script tiene al massimo 9 KB: 400 id bastano per tre giorni di invii.
  props.setProperty('VISTI_INVIATI', JSON.stringify(visti.slice(-400)));
}

// ---------- posta di sistema fuori dalla posta in arrivo ----------

const ETICHETTA_SISTEMA = 'Sistema (rimbalzi e DMARC)';
// Avvisi di mancata consegna, ritardi e report DMARC: servono al CRM, non a chi legge la posta.
const RICERCA_SISTEMA = 'in:inbox {from:mailer-daemon from:postmaster from:noreply-dmarc-support@google.com from:dmarcreport from:dmarc subject:"Report domain" subject:"Delivery Status Notification" subject:"Undeliverable" subject:"Mail delivery failed" subject:"Non recapitabile" subject:"Returned mail"}';

/** Sposta la posta di sistema fuori dalla posta in arrivo, sotto l'etichetta «Sistema (rimbalzi e DMARC)». Solo quella
 *  che il CRM ha già letto (oppure più vecchia di due giorni): così nessun rimbalzo o report va perso. Non cancella niente. */
function riordinaSistema() {
  const props = PropertiesService.getScriptProperties();
  const letti = new Set(JSON.parse(props.getProperty('VISTI') || '[]').concat(JSON.parse(props.getProperty('DMARC_VISTI') || '[]')));
  const vecchio = Date.now() - 2 * 86400000;
  const fili = cerca(RICERCA_SISTEMA, 0, 100);
  if (!fili.length) return;
  const daSpostare = [];
  messaggiDi(fili).forEach(function (messaggi, i) {
    // Una conversazione con un nostro invio e il suo rimbalzo: si sposta solo se tutti i messaggi in arrivo sono di sistema.
    const altri = messaggi.some(function (m) {
      const da = m.getFrom().toLowerCase();
      return !m.isDraft() && !/mailer-daemon|postmaster|dmarc|mimecastreport/.test(da) && !/teatronazionalefirenze/.test(da) && !/report domain/i.test(m.getSubject());
    });
    if (altri) return;
    const pronti = messaggi.every(function (m) {
      return letti.has(m.getId()) || m.getDate().getTime() < vecchio || /teatronazionalefirenze/.test(m.getFrom().toLowerCase());
    });
    if (pronti) daSpostare.push(fili[i]);
  });
  if (!daSpostare.length) return;
  conta(3);
  const etichetta = GmailApp.getUserLabelByName(ETICHETTA_SISTEMA) || GmailApp.createLabel(ETICHETTA_SISTEMA);
  etichetta.addToThreads(daSpostare);
  GmailApp.moveThreadsToArchive(daSpostare);
}

// ---------- posta divisa per gruppi ----------

/** Mette a ogni conversazione in arrivo l'etichetta del suo gruppo (Agenzie, Hotel, Fornitori, CiaoFlorence…). Chi va in quale
 *  gruppo lo decide il database (\`posta_smista\`), non questo codice. Si cercano solo le conversazioni con almeno un messaggio
 *  senza gruppo: di solito nessuna, quindi costa una ricerca. Non archivia, non segna lette, non cancella niente.
 *  Se una conversazione ha già un gruppo (anche messo a mano) resta quello. */
function smistaPosta() {
  const cache = CacheService.getScriptCache();
  let nomi = JSON.parse(cache.get('GRUPPI_POSTA') || 'null');
  if (!nomi) {
    nomi = chiamaRpc('posta_smista', { chiave: chiaveOStop(), fili: [] }).etichette;
    cache.put('GRUPPI_POSTA', JSON.stringify(nomi), 21600);
  }
  const props = PropertiesService.getScriptProperties();
  const fatti = JSON.parse(props.getProperty('SMISTATI') || '{}');
  const ricerca = 'in:inbox' + nomi.map(function (n) { return ' -label:' + n.toLowerCase().replace(/ /g, '-'); }).join('');
  const fili = cerca(ricerca, 0, 100);
  if (!fili.length) return;
  const perGruppo = {};
  const aggiungi = function (nome, i) { (perGruppo[nome] = perGruppo[nome] || []).push(fili[i]); };
  const daChiedere = [];
  const lavorati = {};
  messaggiDi(fili).forEach(function (tutti, i) {
    const messaggi = tutti.filter(function (m) { return !m.isDraft(); });
    const id = fili[i].getId();
    if (!messaggi.length) return;
    const ultimo = messaggi[messaggi.length - 1].getId();
    if (fatti[id] === ultimo) return; // già fatta: non si ripete all'infinito
    lavorati[id] = ultimo;
    conta(1);
    const gia = fili[i].getLabels().map(function (e) { return e.getName(); }).filter(function (n) { return nomi.indexOf(n) !== -1; });
    if (gia.length) {
      gia.forEach(function (n) { aggiungi(n, i); });
      return;
    }
    const da = [];
    const a = [];
    messaggi.forEach(function (m) {
      indirizziIn(m.getFrom()).forEach(function (e) { if (da.indexOf(e) === -1) da.push(e); });
      indirizziIn(m.getTo()).forEach(function (e) { if (a.indexOf(e) === -1 && a.length < 20) a.push(e); });
    });
    daChiedere.push({ i: i, id: id, da: da, a: a });
  });
  if (daChiedere.length) {
    const r = chiamaRpc('posta_smista', {
      chiave: chiaveOStop(),
      fili: daChiedere.map(function (f) { return { id: f.id, da: f.da, a: f.a }; }),
    });
    daChiedere.forEach(function (f) { (r.fili[f.id] || []).forEach(function (n) { aggiungi(n, f.i); }); });
  }
  Object.keys(perGruppo).forEach(function (nome) {
    conta(2);
    (GmailApp.getUserLabelByName(nome) || GmailApp.createLabel(nome)).addToThreads(perGruppo[nome]);
  });
  // Si ricordano le ultime 150 conversazioni (una proprietà tiene al massimo 9 KB).
  const nuovi = Object.keys(lavorati).map(function (k) { return [k, lavorati[k]]; });
  const vecchi = Object.keys(fatti).filter(function (k) { return !lavorati[k]; }).map(function (k) { return [k, fatti[k]]; });
  const tenuti = {};
  nuovi.concat(vecchi).slice(0, 150).forEach(function (x) { tenuti[x[0]] = x[1]; });
  props.setProperty('SMISTATI', JSON.stringify(tenuti));
}

// ---------- report DMARC ----------

/** Un report DMARC (XML) diventa un riassunto compatto: chi ha spedito a nome del dominio e se SPF/DKIM hanno passato. */
function leggiDmarc(xml) {
  const radice = XmlService.parse(xml).getRootElement();
  const ns = radice.getNamespace();
  const figlio = function (el, nome) { return el ? el.getChild(nome, ns) : null; };
  const testoDi = function (el, nome) { const f = figlio(el, nome); return f ? f.getText() : ''; };
  const meta = figlio(radice, 'report_metadata');
  const intervallo = figlio(meta, 'date_range');
  const politica = figlio(radice, 'policy_published');
  const aggregato = {};
  radice.getChildren('record', ns).forEach(function (rec) {
    const riga = figlio(rec, 'row');
    const ev = figlio(riga, 'policy_evaluated');
    const ident = figlio(rec, 'identifiers');
    const chiave = [testoDi(riga, 'source_ip'), testoDi(ev, 'disposition'), testoDi(ev, 'dkim'), testoDi(ev, 'spf'), testoDi(ident, 'header_from')].join('|');
    aggregato[chiave] = aggregato[chiave] || {
      ip: testoDi(riga, 'source_ip'), n: 0, disposizione: testoDi(ev, 'disposition'),
      dkim: testoDi(ev, 'dkim'), spf: testoDi(ev, 'spf'), da: testoDi(ident, 'header_from'),
    };
    aggregato[chiave].n += Number(testoDi(riga, 'count')) || 0;
  });
  const giorno = function (s) { return s ? Utilities.formatDate(new Date(Number(s) * 1000), 'Europe/Rome', 'yyyy-MM-dd') : null; };
  return {
    org: testoDi(meta, 'org_name'),
    da: giorno(testoDi(intervallo, 'begin')),
    a: giorno(testoDi(intervallo, 'end')),
    politica: testoDi(politica, 'p'),
    righe: Object.keys(aggregato).map(function (k) { return aggregato[k]; }),
  };
}

/** Ogni mattina: legge i report DMARC arrivati negli ultimi giorni e ne manda il riassunto al CRM. */
/** Ogni mattina: legge i report DMARC arrivati negli ultimi giorni e ne manda il riassunto al CRM. */
function controllaDmarc() {
  esegui('dmarc', [function () {
    const props = PropertiesService.getScriptProperties();
    chiaveOStop();
    const visti = JSON.parse(props.getProperty('DMARC_VISTI') || '[]');
    const giaVisti = new Set(visti);
    const rapporti = [];
    const nuoviId = [];
    messaggiDi(cerca('subject:"Report Domain" OR subject:"Report domain" has:attachment newer_than:14d', 0, 40)).forEach(function (messaggi) {
      messaggi.forEach(function (m) {
        const id = m.getId();
        if (giaVisti.has(id)) return;
        nuoviId.push(id);
        m.getAttachments().forEach(function (a) {
          try {
            const nome = a.getName().toLowerCase();
            let xml = null;
            if (nome.indexOf('.gz') !== -1) xml = Utilities.ungzip(a.copyBlob().setContentType('application/x-gzip')).getDataAsString();
            else if (nome.indexOf('.zip') !== -1) xml = Utilities.unzip(a.copyBlob().setContentType('application/zip'))[0].getDataAsString();
            else if (nome.indexOf('.xml') !== -1) xml = a.getDataAsString();
            if (!xml) return;
            const r = leggiDmarc(xml);
            r.id = id + ':' + a.getName();
            rapporti.push(r);
          } catch (e) { /* un allegato illeggibile non blocca gli altri */ }
        });
      });
    });
    if (rapporti.length) chiamaCrm('dmarc', { rapporti: rapporti });
    nuoviId.forEach(function (id) { visti.push(id); });
    props.setProperty('DMARC_VISTI', JSON.stringify(visti.slice(-300)));
  }]);
}

// ---------- backup ----------

/** Un esportino dei dati del CRM su Drive, ogni notte. Non è un secondo posto dove *lavorare* i dati: serve solo come
 *  rete di sicurezza se succede qualcosa al database (il piano gratuito di Supabase non tiene backup suoi). */
function backupNotturno() {
  const chiave = chiaveOStop();
  const r = UrlFetchApp.fetch(INDIRIZZO_CRM, {
    method: 'post',
    contentType: 'application/json',
    headers: { 'x-postino-chiave': chiave },
    payload: JSON.stringify({ azione: 'backup' }),
    muteHttpExceptions: true,
  });
  if (r.getResponseCode() !== 200) throw new Error('CRM ha risposto ' + r.getResponseCode() + ': ' + r.getContentText());

  const cartelle = DriveApp.getFoldersByName(CARTELLA_BACKUP);
  const cartella = cartelle.hasNext() ? cartelle.next() : DriveApp.createFolder(CARTELLA_BACKUP);

  const oggi = Utilities.formatDate(new Date(), 'Europe/Rome', 'yyyy-MM-dd');
  cartella.createFile(Utilities.newBlob(r.getContentText(), 'application/json', 'backup-crm-' + oggi + '.json'));

  // Pulizia: tiene solo i backup degli ultimi GIORNI_DA_TENERE giorni.
  const limite = new Date();
  limite.setDate(limite.getDate() - GIORNI_DA_TENERE);
  const file = cartella.getFiles();
  while (file.hasNext()) {
    const f = file.next();
    if (f.getName().indexOf('backup-crm-') === 0 && f.getDateCreated() < limite) f.setTrashed(true);
  }
}

// ---------- collegamento con Google: l'assistente del gestionale legge la posta intera e lavora su Drive ----------
// L'assistente sul server non vede Gmail e Drive: quando una nota lo chiede chiama questa app web (doPost) con la chiave
// del collegamento. Ogni azione fa una cosa sola e restituisce testo già pulito; gli errori tornano come { errore }.

const CARTELLA_DOCUMENTI = 'Teatro Nazionale Firenze';
const CARTELLA_ASSISTENTE = "Dall'assistente";
const PONTE_MAX_MESSAGGIO = 8000;
const PONTE_MAX_TOTALE = 40000;
const MIME_GOOGLE = {
  doc: 'application/vnd.google-apps.document',
  foglio: 'application/vnd.google-apps.spreadsheet',
  presentazione: 'application/vnd.google-apps.presentation',
};

/** La chiave del collegamento: la crea lo script la prima volta e non cambia più. */
function chiavePonte() {
  const props = PropertiesService.getScriptProperties();
  let chiave = props.getProperty('CHIAVE_PONTE');
  if (!chiave) {
    chiave = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
    props.setProperty('CHIAVE_PONTE', chiave);
  }
  return chiave;
}

function htmlSicuro(t) {
  return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Il link dell'app web aperto da Osaid: registra sul server indirizzo e chiave del collegamento. */
function doGet() {
  let esito;
  try {
    chiamaRpc('ponte_registra', { chiave: chiaveOStop(), url: ScriptApp.getService().getUrl(), chiave_ponte: chiavePonte(), versione: VERSIONE });
    esito = '✅ Collegamento con Google attivo. Puoi chiudere questa pagina.';
  } catch (e) {
    esito = '⚠️ Collegamento non riuscito: ' + String(e).slice(0, 400);
  }
  return HtmlService.createHtmlOutput('<p style="font:18px/1.5 system-ui,sans-serif;margin:40px">' + htmlSicuro(esito) + '</p>')
    .setTitle('Postino — collegamento con Google');
}

/** Le richieste dell'assistente. Senza la chiave giusta non fa niente. */
function doPost(e) {
  let corpo;
  try {
    corpo = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (er) {
    return rispostaPonte({ errore: 'richiesta non leggibile' });
  }
  const giusta = PropertiesService.getScriptProperties().getProperty('CHIAVE_PONTE');
  if (!giusta || typeof corpo.chiave !== 'string' || corpo.chiave !== giusta) return rispostaPonte({ errore: 'non autorizzato' });
  const lavoro = PONTE[corpo.azione];
  if (!lavoro) return rispostaPonte({ errore: 'azione sconosciuta: ' + corpo.azione });
  try {
    return rispostaPonte(Object.assign({ ok: true, versione: VERSIONE }, lavoro(corpo)));
  } catch (er) {
    return rispostaPonte({ errore: String((er && er.message) || er).slice(0, 400), quota: quotaFinita(er) });
  }
}

function rispostaPonte(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function taglia(t, max) {
  t = String(t || '');
  return t.length > max ? t.slice(0, max) + '\\n…[tagliato: il resto non è stato letto]' : t;
}

/** Il testo di un messaggio senza la storia citata sotto («Il giorno … ha scritto:», righe con «>»): la conversazione
 *  intera arriva comunque, messaggio per messaggio. */
function pulisciTesto(t) {
  const righe = String(t || '').replace(/\\r/g, '').split('\\n');
  const out = [];
  for (let i = 0; i < righe.length; i++) {
    const r = righe[i].trim();
    if (out.length && /^(Il giorno .+ha scritto:|On .+wrote:|Le .+a écrit\\s?:|Am .+schrieb .+:|El .+escribió:)$/i.test(r)) break;
    if (/^>/.test(r)) continue;
    out.push(righe[i]);
  }
  return out.join('\\n').replace(/\\n{3,}/g, '\\n\\n').trim();
}

function ponteStato() {
  return {
    account: Session.getEffectiveUser().getEmail(),
    spazio_usato_mb: Math.round(DriveApp.getStorageUsed() / 1048576),
    spazio_totale_mb: Math.round(DriveApp.getStorageLimit() / 1048576),
    drive_api: typeof Drive !== 'undefined',
  };
}

function ponteCercaPosta(c) {
  const ricerca = String(c.ricerca || '').trim();
  if (!ricerca) throw new Error('manca la ricerca (sintassi di Gmail, es. from:ciaoflorence.it newer_than:30d)');
  const quanti = Math.min(Math.max(Number(c.quanti) || 8, 1), 15);
  const fili = GmailApp.search(ricerca, 0, quanti);
  if (!fili.length) return { fili: [] };
  const messaggi = GmailApp.getMessagesForThreads(fili);
  return {
    fili: fili.map(function (f, i) {
      const ms = messaggi[i];
      // Le bozze non sono email partite: si contano a parte. Il 4/12 una bozza mai inviata a Hilitravel è stata
      // letta come «email del 3/12» e l'assistente ha scritto la risposta come se ne esistesse già una.
      const veri = ms.filter(function (m) { return !m.isDraft(); });
      const base = veri.length ? veri : ms;
      const ultimo = base[base.length - 1];
      const persone = {};
      veri.forEach(function (m) { persone[m.getFrom()] = true; });
      const voce = {
        filo: f.getId(),
        oggetto: f.getFirstMessageSubject(),
        messaggi: veri.length,
        ultimo_il: ultimo.getDate().toISOString(),
        persone: Object.keys(persone).slice(0, 8),
        ultimo_messaggio: ultimo.getId(),
        ultimo_estratto: pulisciTesto(ultimo.getPlainBody()).slice(0, 400),
      };
      if (ms.length > veri.length) voce.bozze_non_inviate = ms.length - veri.length;
      if (!veri.length) voce.attenzione = 'SOLO BOZZE: in questa conversazione non è partita nessuna email';
      return voce;
    }),
  };
}

function ponteLeggiPosta(c) {
  let filo = null;
  if (c.filo) filo = GmailApp.getThreadById(String(c.filo));
  else if (c.messaggio) {
    const m = GmailApp.getMessageById(String(c.messaggio));
    filo = m ? m.getThread() : null;
  }
  if (!filo) throw new Error('conversazione non trovata in Gmail (serve il filo o un messaggio)');
  const ms = filo.getMessages();
  let spazio = PONTE_MAX_TOTALE;
  const letti = [];
  let tralasciati = 0;
  // dal più recente al più vecchio finché c'è spazio: i messaggi recenti contano di più
  for (let i = ms.length - 1; i >= 0; i--) {
    const m = ms[i];
    let corpo = pulisciTesto(m.getPlainBody());
    if (corpo.length > PONTE_MAX_MESSAGGIO) corpo = corpo.slice(0, PONTE_MAX_MESSAGGIO) + ' …[tagliato]';
    if (corpo.length > spazio) {
      tralasciati = i + 1;
      break;
    }
    spazio -= corpo.length;
    const allegati = m.getAttachments({ includeInlineImages: false }).map(function (a, j) {
      return { indice: j, nome: a.getName(), tipo: a.getContentType(), kb: Math.round(a.getSize() / 1024) };
    });
    const voce = {
      messaggio: m.getId(), da: m.getFrom(), a: m.getTo(), cc: m.getCc(), data: m.getDate().toISOString(),
      oggetto: m.getSubject(), testo: corpo, allegati: allegati,
    };
    // una bozza ha la data dell'ultimo salvataggio, non di un invio: va detto chiaro (vedi ponteCercaPosta)
    if (m.isDraft()) voce.bozza = 'BOZZA NON INVIATA: nessuno l\\'ha ricevuta';
    letti.unshift(voce);
  }
  return { filo: filo.getId(), oggetto: filo.getFirstMessageSubject(), messaggi: letti, piu_vecchi_non_letti: tralasciati };
}

function ponteLeggiAllegato(c) {
  const m = GmailApp.getMessageById(String(c.messaggio || ''));
  if (!m) throw new Error('messaggio non trovato in Gmail');
  const a = m.getAttachments({ includeInlineImages: false })[Number(c.indice) || 0];
  if (!a) throw new Error('allegato non trovato');
  return { nome: a.getName(), tipo: a.getContentType(), testo: taglia(testoDaBlob(a.copyBlob(), a.getContentType(), a.getName()), PONTE_MAX_TOTALE) };
}

// --- testo dei file ---

function testoDoc(id) {
  return DocumentApp.openById(id).getBody().getText();
}

function testoFoglio(id) {
  return SpreadsheetApp.openById(id).getSheets().map(function (sh) {
    const valori = sh.getDataRange().getDisplayValues().slice(0, 300);
    return '## Foglio «' + sh.getName() + '» (' + sh.getLastRow() + ' righe)\\n' + valori.map(function (r) { return r.join('\\t'); }).join('\\n');
  }).join('\\n\\n');
}

function testoPresentazione(id) {
  return SlidesApp.openById(id).getSlides().map(function (s, i) {
    const pezzi = [];
    s.getShapes().forEach(function (sh) {
      try {
        const t = sh.getText().asString().trim();
        if (t) pezzi.push(t);
      } catch (e) { /* forma senza testo */ }
    });
    return '## Slide ' + (i + 1) + '\\n' + pezzi.join('\\n');
  }).join('\\n\\n');
}

function testoDaXml(xml) {
  return String(xml)
    .replace(/<\\/w:p>|<\\/a:p>|<w:br\\/>|<\\/si>/g, '\\n').replace(/<w:tab\\/>/g, '\\t').replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&')
    .replace(/\\n{3,}/g, '\\n\\n').trim();
}

/** Word, PowerPoint ed Excel sono archivi zip di XML: il testo si legge senza convertirli. */
function testoOffice(blob, nome) {
  const parti = Utilities.unzip(blob.copyBlob().setContentType('application/zip'));
  const per = {};
  parti.forEach(function (p) { per[p.getName()] = p; });
  if (per['word/document.xml']) return testoDaXml(per['word/document.xml'].getDataAsString());
  const slide = Object.keys(per).filter(function (n) { return /^ppt\\/slides\\/slide\\d+\\.xml$/.test(n); })
    .sort(function (a, b) { return Number(a.match(/\\d+/)[0]) - Number(b.match(/\\d+/)[0]); });
  if (slide.length) return slide.map(function (n, i) { return '## Slide ' + (i + 1) + '\\n' + testoDaXml(per[n].getDataAsString()); }).join('\\n\\n');
  if (per['xl/sharedStrings.xml']) return '(Excel: tutte le scritte del file, senza la tabella)\\n' + testoDaXml(per['xl/sharedStrings.xml'].getDataAsString());
  throw new Error('formato di «' + nome + '» non riconosciuto');
}

/** PDF e foto: si convertono in un documento Google temporaneo (con il riconoscimento del testo), si legge e si butta.
 *  Serve il servizio avanzato «Drive API» nel Postino. */
function testoConvertito(blob, nome) {
  if (typeof Drive === 'undefined') {
    throw new Error('per leggere PDF e foto va attivato il servizio «Drive API» nel Postino (Servizi → Drive API → Aggiungi)');
  }
  const copia = Drive.Files.create
    ? Drive.Files.create({ name: 'ponte-temporaneo — ' + nome, mimeType: MIME_GOOGLE.doc }, blob)
    : Drive.Files.insert({ title: 'ponte-temporaneo — ' + nome, mimeType: MIME_GOOGLE.doc }, blob, { convert: true, ocr: true });
  try {
    return testoDoc(copia.id);
  } finally {
    DriveApp.getFileById(copia.id).setTrashed(true);
  }
}

function testoDaBlob(blob, tipo, nome) {
  tipo = String(tipo || '');
  const n = String(nome || '').toLowerCase();
  if (/^text\\/|json|csv|xml$/.test(tipo) || /\\.(txt|md|csv|json)$/.test(n)) return blob.getDataAsString();
  if (/officedocument|msword|ms-excel|ms-powerpoint/.test(tipo) || /\\.(docx|pptx|xlsx)$/.test(n)) {
    try {
      return testoOffice(blob, nome);
    } catch (e) {
      return testoConvertito(blob, nome);
    }
  }
  if (/pdf$/.test(tipo) || /^image\\//.test(tipo) || /\\.pdf$/.test(n)) return testoConvertito(blob, nome);
  throw new Error('non so leggere i file di tipo ' + (tipo || n));
}

// --- Drive ---

function infoFile(f) {
  let cartella = '';
  try {
    const p = f.getParents();
    if (p.hasNext()) cartella = p.next().getName();
  } catch (e) { /* file senza cartella visibile */ }
  return {
    id: f.getId(), nome: f.getName(), tipo: f.getMimeType(), modificato_il: f.getLastUpdated().toISOString(),
    kb: Math.round(f.getSize() / 1024), cartella: cartella, link: f.getUrl(),
  };
}

function sottocartella(padre, nome, crea) {
  const it = padre.getFoldersByName(nome);
  if (it.hasNext()) return it.next();
  if (!crea) throw new Error('cartella «' + nome + '» non trovata dentro «' + padre.getName() + '»');
  return padre.createFolder(nome);
}

function cartellaRadice(crea) {
  return sottocartella(DriveApp.getRootFolder(), CARTELLA_DOCUMENTI, crea);
}

/** Una cartella da leggere: per id, per percorso dal «Il mio Drive» (es. «Teatro Nazionale Firenze/Presentazioni»),
 *  oppure la cartella del teatro. */
function cartellaDaLeggere(c) {
  if (c.cartella_id) return DriveApp.getFolderById(String(c.cartella_id));
  const percorso = String(c.cartella || '').replace(/^\\/+|\\/+$/g, '');
  if (!percorso) return cartellaRadice(true);
  let attuale = DriveApp.getRootFolder();
  percorso.split('/').forEach(function (nome) { attuale = sottocartella(attuale, nome.trim(), false); });
  return attuale;
}

/** Dove l'assistente può scrivere: solo dentro «Teatro Nazionale Firenze» (di base nella sottocartella «Dall'assistente»). */
function cartellaDaScrivere(percorso) {
  const pulito = String(percorso || '').replace(/^\\/+|\\/+$/g, '').replace(new RegExp('^' + CARTELLA_DOCUMENTI + '/?'), '');
  let attuale = cartellaRadice(true);
  (pulito ? pulito.split('/') : [CARTELLA_ASSISTENTE]).forEach(function (nome) { attuale = sottocartella(attuale, nome.trim(), true); });
  return attuale;
}

function controllaProprietario(f) {
  const io = Session.getEffectiveUser().getEmail();
  const proprietario = f.getOwner();
  if (!proprietario || proprietario.getEmail() !== io) {
    throw new Error('«' + f.getName() + '» è di un\\'altra persona: lo modifico solo se è del teatro (si può fare una copia nella cartella del teatro)');
  }
}

function ponteCercaDocumenti(c) {
  const parole = String(c.parole || '').replace(/['\\\\]/g, ' ').trim();
  if (parole.length < 2) throw new Error('scrivi almeno 2 lettere da cercare');
  const it = DriveApp.searchFiles("trashed = false and (title contains '" + parole + "' or fullText contains '" + parole + "')");
  const out = [];
  while (it.hasNext() && out.length < 20) {
    const f = it.next();
    if (f.getName().indexOf('ponte-temporaneo') === 0) continue;
    out.push(infoFile(f));
  }
  return { documenti: out };
}

function ponteCartella(c) {
  const cart = cartellaDaLeggere(c);
  const sotto = [];
  const fs = cart.getFolders();
  while (fs.hasNext() && sotto.length < 100) {
    const s = fs.next();
    sotto.push({ id: s.getId(), nome: s.getName() });
  }
  const file = [];
  const it = cart.getFiles();
  while (it.hasNext() && file.length < 150) file.push(infoFile(it.next()));
  return { cartella: cart.getName(), id: cart.getId(), link: cart.getUrl(), sottocartelle: sotto, file: file };
}

function ponteLeggiDocumento(c) {
  const f = DriveApp.getFileById(String(c.id || ''));
  const tipo = f.getMimeType();
  let t;
  if (tipo === MIME_GOOGLE.doc) t = testoDoc(f.getId());
  else if (tipo === MIME_GOOGLE.foglio) t = testoFoglio(f.getId());
  else if (tipo === MIME_GOOGLE.presentazione) t = testoPresentazione(f.getId());
  else t = testoDaBlob(f.getBlob(), tipo, f.getName());
  return Object.assign(infoFile(f), { testo: taglia(t, PONTE_MAX_TOTALE) });
}

/** Scrive righe di testo in un documento: «# », «## », «### » diventano titoli, «- » un elenco puntato. */
function scriviCorpo(body, testo) {
  String(testo || '').replace(/\\r/g, '').split('\\n').forEach(function (riga) {
    if (/^### /.test(riga)) body.appendParagraph(riga.slice(4)).setHeading(DocumentApp.ParagraphHeading.HEADING3);
    else if (/^## /.test(riga)) body.appendParagraph(riga.slice(3)).setHeading(DocumentApp.ParagraphHeading.HEADING2);
    else if (/^# /.test(riga)) body.appendParagraph(riga.slice(2)).setHeading(DocumentApp.ParagraphHeading.HEADING1);
    else if (/^\\s*[-•] /.test(riga)) body.appendListItem(riga.replace(/^\\s*[-•] /, '')).setGlyphType(DocumentApp.GlyphType.BULLET);
    else body.appendParagraph(riga).setHeading(DocumentApp.ParagraphHeading.NORMAL);
  });
}

/** Un documento nuovo comincia con un paragrafo vuoto: si toglie, se dopo c'è altro. */
function togliPrimoVuoto(body) {
  try {
    if (body.getNumChildren() > 1 && body.getChild(0).getType() === DocumentApp.ElementType.PARAGRAPH &&
        body.getChild(0).asParagraph().getText() === '') body.getChild(0).removeFromParent();
  } catch (e) { /* va bene anche con il paragrafo vuoto */ }
}

function ponteCreaDocumento(c) {
  const nome = String(c.nome || '').trim().slice(0, 150);
  if (!nome) throw new Error('manca il nome del documento');
  const cartella = cartellaDaScrivere(c.cartella);
  const doc = DocumentApp.create(nome);
  const body = doc.getBody();
  scriviCorpo(body, c.testo);
  togliPrimoVuoto(body);
  doc.saveAndClose();
  const f = DriveApp.getFileById(doc.getId());
  f.moveTo(cartella);
  return infoFile(f);
}

function ponteAggiornaDocumento(c) {
  const f = DriveApp.getFileById(String(c.id || ''));
  if (f.getMimeType() !== MIME_GOOGLE.doc) {
    throw new Error('modifico solo i documenti Google: di un file Word o PDF si crea un documento nuovo nella stessa cartella');
  }
  controllaProprietario(f);
  const doc = DocumentApp.openById(f.getId());
  const body = doc.getBody();
  const prima = body.getText();
  if (c.modo === 'sostituisci') body.clear();
  scriviCorpo(body, c.testo);
  togliPrimoVuoto(body);
  doc.saveAndClose();
  return Object.assign(infoFile(f), { prima: taglia(prima, 3000), cronologia: 'la versione di prima resta in File → Cronologia versioni' });
}

function ponteAggiornaFoglio(c) {
  const f = DriveApp.getFileById(String(c.id || ''));
  if (f.getMimeType() !== MIME_GOOGLE.foglio) throw new Error('non è un foglio Google');
  controllaProprietario(f);
  const valori = c.valori;
  if (!Array.isArray(valori) || !valori.length || !Array.isArray(valori[0])) throw new Error('valori: una tabella di righe, es. [["Nome","Telefono"]]');
  const colonne = valori[0].length;
  if (valori.some(function (r) { return !Array.isArray(r) || r.length !== colonne; })) throw new Error('tutte le righe devono avere lo stesso numero di celle');
  if (valori.length * colonne > 500) throw new Error('al massimo 500 celle per volta');
  const ss = SpreadsheetApp.openById(f.getId());
  const sh = c.foglio ? ss.getSheetByName(String(c.foglio)) : ss.getSheets()[0];
  if (!sh) throw new Error('foglio «' + c.foglio + '» non trovato');
  const zona = c.intervallo ? sh.getRange(String(c.intervallo)) : sh.getRange(sh.getLastRow() + 1, 1, valori.length, colonne);
  if (zona.getNumRows() !== valori.length || zona.getNumColumns() !== colonne) {
    throw new Error('l\\'intervallo ' + zona.getA1Notation() + ' non ha la stessa forma dei valori');
  }
  const prima = zona.getDisplayValues();
  zona.setValues(valori);
  return Object.assign(infoFile(f), { foglio: sh.getName(), intervallo: zona.getA1Notation(), prima: prima });
}

const PONTE = {
  stato: ponteStato,
  cerca_posta: ponteCercaPosta,
  leggi_posta: ponteLeggiPosta,
  leggi_allegato: ponteLeggiAllegato,
  cerca_documenti: ponteCercaDocumenti,
  cartella: ponteCartella,
  leggi_documento: ponteLeggiDocumento,
  crea_documento: ponteCreaDocumento,
  aggiorna_documento: ponteAggiornaDocumento,
  aggiorna_foglio: ponteAggiornaFoglio,
};

// ---------- calendario → pagina «Date del teatro» ----------
// Il calendario si legge con CalendarApp (non con la posta): niente quota di Gmail. I dati vanno al database con le funzioni
// pubbliche date_postino_calendario / date_postino_bozze_fatte, che controllano la chiave del Postino (nel database c'è solo
// l'impronta). Se la lettura si ferma per più di 2 ore, il database manda da solo un avviso sul telefono.

const CALENDARIO = 'teatronazionalefirenze@gmail.com';
const INDIRIZZO_RPC = 'https://fcarfyibyhmgpvxdwxvl.supabase.co/rest/v1/rpc/';
const CHIAVE_PUBBLICA = 'sb_publishable_Q4d6rxfR-VnNOf1mZmHSLw_nvwG8ohC';
const GIORNI_CALENDARIO = 400;
const MITTENTE_DATE = 'ticketoffice@teatronazionalefirenze.it';

function chiamaRpc(nome, corpo) {
  const r = UrlFetchApp.fetch(INDIRIZZO_RPC + nome, {
    method: 'post',
    contentType: 'application/json',
    headers: { apikey: CHIAVE_PUBBLICA, Authorization: 'Bearer ' + CHIAVE_PUBBLICA },
    payload: JSON.stringify(corpo),
    muteHttpExceptions: true,
  });
  if (r.getResponseCode() !== 200) throw new Error('Pagina date: ' + nome + ' ha risposto ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 300));
  return JSON.parse(r.getContentText());
}

function giornoRoma(d) {
  return Utilities.formatDate(d, 'Europe/Rome', 'yyyy-MM-dd');
}

/** Legge il calendario e lo manda alla pagina delle date; crea le bozze di avviso chieste dalla pagina. (Si può eseguire a mano.) */
function controllaCalendario() {
  const cal = CalendarApp.getCalendarById(CALENDARIO) || CalendarApp.getDefaultCalendar();
  const adesso = new Date();
  const inizio = new Date(adesso.getTime() - 86400000); // da ieri: le serate iniziate ieri che finiscono oggi
  const fine = new Date(adesso.getTime() + GIORNI_CALENDARIO * 86400000);
  creaEventiChiesti(cal);
  modificaEventiChiesti(cal);
  eliminaEventiChiesti(cal);
  const scritte = scriviCalendario(cal);
  const eventi = cal.getEvents(inizio, fine).map(function (e) {
    const tutto = e.isAllDayEvent();
    return {
      aggiornato: e.getLastUpdated().toISOString(),
      uid: e.getId(),
      titolo: e.getTitle() || '',
      descrizione: String(e.getDescription() || '').slice(0, 3000),
      colore: e.getColor() || '',
      inizio: tutto ? giornoRoma(e.getAllDayStartDate()) : e.getStartTime().toISOString(),
      fine: tutto ? giornoRoma(e.getAllDayEndDate()) : e.getEndTime().toISOString(),
      tutto_il_giorno: tutto,
    };
  });
  const r = chiamaRpc('date_postino_calendario', { chiave: chiaveOStop(), da: giornoRoma(adesso), a: giornoRoma(fine), eventi: eventi, scritte: scritte });
  creaBozzeDate(r.bozze || []);
}

// Colori di Google Calendar della regola di Osaid: verde confermato, giallo opzione, rosso annullato.
const COLORE_STATO = { Confermato: '10', Opzione: '5', Annullato: '11' };
const PREFISSO_STATO = /^\\s*(?:🔶\\s*)?(?:(?:II\\s+)?OPZ\\b\\s*[:\\-–—]?|DA CONFERMARE\\b\\s*[:\\-–—]?|ANNULLATO\\b\\s*[:\\-–—]?|CANCELLATO\\b\\s*[:\\-–—]?)\\s*/i;

// Le «marche» davanti al titolo restano sempre al loro posto, prima del prefisso dello stato: «POSTI RISERVATI — OPZ - …».
// (POSTI RISERVATI = gruppo che non chiude la giornata; PROMEMORIA = un avviso, non un evento.)
const MARCA_TITOLO = /^\\s*(POSTI RISERVATI|PROMEMORIA)\\s*[—–-]\\s*/i;

/** Il titolo con il prefisso giusto per lo stato: «OPZ - …», «ANNULLATO — …», nessun prefisso se confermato. */
function titoloPerStato(titolo, stato) {
  let pulito = String(titolo || '');
  let marca = '';
  const m = pulito.match(MARCA_TITOLO);
  if (m) {
    marca = m[1].toUpperCase() + ' — ';
    pulito = pulito.slice(m[0].length);
  }
  if (stato === 'Promemoria') marca = 'PROMEMORIA — ';
  for (let i = 0; i < 4 && PREFISSO_STATO.test(pulito); i++) pulito = pulito.replace(PREFISSO_STATO, '');
  pulito = pulito.replace(/\\s*\\((?:DA CONFERMARE|OPZIONE|OPZ)\\)\\s*/ig, ' ').trim();
  if (stato === 'Opzione') return marca + 'OPZ - ' + pulito;
  if (stato === 'Annullato') return marca + 'ANNULLATO — ' + pulito;
  return marca + pulito;
}

/** Crea nel calendario gli eventi chiesti dalle note di Osaid (coda calendario_da_creare): il giro delle note sul PC non ha
 *  il calendario, quindi li mette in coda e li crea il Postino. Colori: verde confermato, giallo opzione, rosso annullato. */
function creaEventiChiesti(cal) {
  const chiesti = chiamaRpc('calendario_postino_da_creare', { chiave: chiaveOStop() }) || [];
  if (!chiesti.length) return;
  const giorno = function (s) { const p = String(s).split('-'); return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2])); };
  const esiti = chiesti.map(function (c) {
    try {
      const opzioni = {};
      if (c.descrizione) opzioni.description = c.descrizione;
      if (c.luogo) opzioni.location = c.luogo;
      if (c.invitati) opzioni.guests = c.invitati;
      const titolo = titoloPerStato(c.titolo, c.stato);
      const e = c.tutto_il_giorno
        ? (c.giorno_fine > c.giorno && giorno(c.giorno_fine) - giorno(c.giorno) > 86400000
            ? cal.createAllDayEvent(titolo, giorno(c.giorno), giorno(c.giorno_fine), opzioni)
            : cal.createAllDayEvent(titolo, giorno(c.giorno), opzioni))
        : cal.createEvent(titolo, new Date(c.inizio), new Date(c.fine), opzioni);
      if (COLORE_STATO[c.stato]) e.setColor(COLORE_STATO[c.stato]);
      // L'avviso sul telefono prima dell'evento (i promemoria: all'ora esatta). Senza, valgono gli avvisi del calendario.
      if (c.promemoria_minuti !== null && c.promemoria_minuti !== undefined) {
        e.removeAllReminders();
        e.addPopupReminder(Number(c.promemoria_minuti));
      }
      return { id: c.id, uid: e.getId() };
    } catch (er) {
      return { id: c.id, errore: String(er).slice(0, 200) };
    }
  });
  chiamaRpc('calendario_postino_creati', { chiave: chiaveOStop(), esiti: esiti });
}

/** Fa nel calendario le modifiche chieste dal gestionale (coda calendario_da_modificare): titolo, giorni o ora, note.
 *  Il titolo arriva com'è scritto nell'app: lo stato (colore e «OPZ - ») lo sistema poi scriviCalendario. */
function modificaEventiChiesti(cal) {
  const chiesti = chiamaRpc('calendario_postino_da_modificare', { chiave: chiaveOStop() }) || [];
  if (!chiesti.length) return;
  const giorno = function (s) { const p = String(s).split('-'); return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2])); };
  const esiti = chiesti.map(function (c) {
    try {
      const e = cal.getEventById(c.uid);
      if (!e) throw new Error('evento non trovato nel calendario');
      if (c.inizio) {
        if (c.tutto_il_giorno) {
          if (c.giorno_fine > c.giorno && giorno(c.giorno_fine) - giorno(c.giorno) > 86400000) e.setAllDayDates(giorno(c.giorno), giorno(c.giorno_fine));
          else e.setAllDayDate(giorno(c.giorno));
        } else {
          e.setTime(new Date(c.inizio), new Date(c.fine));
        }
      }
      if (c.titolo) e.setTitle(c.titolo);
      const prima = String(e.getDescription() || '');
      let descrizione = c.descrizione !== null && c.descrizione !== undefined ? String(c.descrizione) : prima;
      if (c.nota) {
        const quando = Utilities.formatDate(new Date(), 'Europe/Rome', 'dd/MM HH:mm');
        descrizione = descrizione.replace(/\\s+$/, '') + '\\n\\n— Nota del ' + quando + ' (dal gestionale): ' + c.nota;
      }
      if (descrizione !== prima) e.setDescription(descrizione);
      return { id: c.id };
    } catch (er) {
      return { id: c.id, errore: String(er).slice(0, 200) };
    }
  });
  chiamaRpc('calendario_postino_modificati', { chiave: chiaveOStop(), esiti: esiti });
}

/** Toglie dal calendario gli eventi che il gestionale ha chiesto di eliminare. Un evento già sparito vale come fatto. */
function eliminaEventiChiesti(cal) {
  const chiesti = chiamaRpc('calendario_postino_da_eliminare', { chiave: chiaveOStop() }) || [];
  if (!chiesti.length) return;
  const esiti = chiesti.map(function (c) {
    try {
      const e = cal.getEventById(c.uid);
      if (e) e.deleteEvent();
      return { id: c.id };
    } catch (er) {
      return { id: c.id, errore: String(er).slice(0, 200) };
    }
  });
  chiamaRpc('calendario_postino_modificati', { chiave: chiaveOStop(), esiti: esiti });
}

/** Scrive nel calendario gli stati scelti dalla pagina delle date. Restituisce l'esito per evento. */
function scriviCalendario(cal) {
  const daScrivere = chiamaRpc('date_postino_da_scrivere', { chiave: chiaveOStop() }) || [];
  return daScrivere.map(function (w) {
    try {
      const e = cal.getEventById(w.uid);
      if (!e) throw new Error('evento non trovato nel calendario');
      e.setColor(COLORE_STATO[w.stato]);
      const titolo = titoloPerStato(e.getTitle(), w.stato);
      if (titolo && titolo !== e.getTitle()) e.setTitle(titolo);
      const quando = Utilities.formatDate(new Date(), 'Europe/Rome', 'dd/MM HH:mm');
      e.setDescription(String(e.getDescription() || '').replace(/\\s+$/, '') + '\\n\\nStato: ' + w.stato + ' (cambiato dalla pagina Date del teatro il ' + quando + ')');
      return { uid: w.uid };
    } catch (er) {
      return { uid: w.uid, errore: String(er).slice(0, 200) };
    }
  });
}

/** Le email di avviso dei cambi chieste dalla pagina delle date diventano BOZZE di Gmail. Mai inviate. */
function creaBozzeDate(bozze) {
  if (!bozze.length) return;
  const elenco = alias();
  const mittente = elenco.indexOf(MITTENTE_DATE) !== -1 ? MITTENTE_DATE : (elenco.indexOf(MITTENTE) !== -1 ? MITTENTE : null);
  const fatte = [];
  bozze.forEach(function (b) {
    try {
      const opzioni = {};
      if (b.cc) opzioni.cc = b.cc;
      if (mittente) { opzioni.from = mittente; opzioni.name = NOME_MITTENTE; }
      conta(1);
      GmailApp.createDraft(b.a, b.oggetto || '', b.testo || '', opzioni);
      fatte.push({ id: b.id });
    } catch (e) {
      if (quotaFinita(e)) return; // resta in coda: si riprova al giro dopo
      fatte.push({ id: b.id, errore: String(e).slice(0, 280) });
    }
  });
  if (fatte.length) chiamaRpc('date_postino_bozze_fatte', { chiave: chiaveOStop(), fatte: fatte });
}
`,B=100;async function V(e,t,n){for(let r=0;r<e.length;r+=B)await t(e.slice(r,r+B)),n(Math.min(r+B,e.length))}async function H(e,t,n){await V(t,async t=>{let{error:n}=await s.from(e).upsert(t,{onConflict:`id`,ignoreDuplicates:!0});if(n)throw Error(`${e}: ${n.message}`)},n)}var U=e=>(e??``).trim().toLowerCase(),W=e=>`${e.organizzazione??``}|${e.nome??``}`.trim().toLowerCase();async function G(e){let t=await h(),n=new Set(t.map(e=>U(e.email)).filter(Boolean)),r=new Set(t.filter(e=>!e.email).map(W)),i=[];for(let t of e){let e=U(t.email);(e?n.has(e):r.has(W(t)))||(e?n.add(e):r.add(W(t)),i.push({...t,email:e||null}))}return{nuovi:i,saltati:e.length-i.length}}async function K(e,t){let{nuovi:n,saltati:r}=await G(e);return await V(n,async e=>{let{error:t}=await s.from(`contatti`).insert(e);if(t)throw Error(`contatti: ${t.message}`)},e=>t(`Contatti: ${e} di ${n.length}`)),{inseriti:n.length,saltati:r}}async function q(e,t){let n=e.leads??[],r=e.interazioni??[],i=e.bozze??[];await H(`leads`,n,e=>t(`Lead: ${e} di ${n.length}`)),await H(`interazioni`,r,e=>t(`Interazioni: ${e} di ${r.length}`)),await H(`bozze`,i,e=>t(`Bozze: ${e} di ${i.length}`));let a=await K(e.contatti??[],t);return{leads:n.length,interazioni:r.length,bozze:i.length,contatti:a.inseriti,contattiSaltati:a.saltati}}function J(e){let t=e.replace(/^﻿/,``),n=t.split(/\r?\n/,1)[0]??``,r=(n.match(/;/g)?.length??0)>(n.match(/,/g)?.length??0)?`;`:`,`,i=[],a=[],o=``,s=!1;for(let e=0;e<t.length;e++){let n=t[e];s?n===`"`&&t[e+1]===`"`?(o+=`"`,e++):n===`"`?s=!1:o+=n:n===`"`?s=!0:n===r?(a.push(o),o=``):n===`
`||n===`\r`?(n===`\r`&&t[e+1]===`
`&&e++,a.push(o),a.some(e=>e.trim()!==``)&&i.push(a),a=[],o=``):o+=n}return a.push(o),a.some(e=>e.trim()!==``)&&i.push(a),i}var Y={EMAIL:`email`,MAIL:`email`,"E-MAIL":`email`,NOME:`nome`,REFERENTE:`nome`,PERSONA:`nome`,HOTEL:`organizzazione`,ORGANIZZAZIONE:`organizzazione`,AZIENDA:`organizzazione`,STRUTTURA:`organizzazione`,SCUOLA:`organizzazione`,ENTE:`organizzazione`,RUOLO:`ruolo`,TELEFONO:`telefono`,TEL:`telefono`,CELLULARE:`telefono`,STELLE:`stelle`,ZONA:`zona`,CITTA:`zona`,CITTÀ:`zona`,COMUNE:`zona`,FONTE:`fonte`,SITO:`sito`,WEB:`sito`,NOTE:`note`,CATEGORIA:`categoria`};function X(e,t,n){let[r,...i]=e;if(!r)return{contatti:[],colonne:[]};let a=r.map(e=>Y[e.trim().toUpperCase()]??null);return{contatti:i.map(e=>{let r={categoria:t,gruppo:n,stato:`non_contattato`};return a.forEach((t,n)=>{let i=(e[n]??``).trim();t&&i&&(r[t]=i)}),r}).filter(e=>e.email||e.organizzazione||e.nome),colonne:a.filter(Boolean)}}var Z=x();function Q(){let{email:e,nome:t}=T(),[n,r]=(0,R.useState)([]),[i,a]=(0,R.useState)(null),o=window.matchMedia(`(display-mode: standalone)`).matches;return(0,R.useEffect)(()=>{d().then(r).catch(()=>{});let e=e=>{e.preventDefault(),a(e)};return window.addEventListener(`beforeinstallprompt`,e),()=>window.removeEventListener(`beforeinstallprompt`,e)},[]),(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`div`,{className:`testata`,children:(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`p`,{className:`sopratitolo`,children:t||e}),(0,Z.jsx)(`h1`,{className:`titolo-pagina`,children:`Impostazioni`})]})}),(0,Z.jsxs)(`div`,{className:`chips a-capo solo-telefono`,style:{marginBottom:14},children:[(0,Z.jsx)(`button`,{className:`chip`,onClick:()=>C(`conversazioni`),children:`Conversazioni`}),(0,Z.jsx)(`button`,{className:`chip`,onClick:()=>C(`documenti`),children:`Documenti e link`}),(0,Z.jsx)(`button`,{className:`chip`,onClick:()=>C(`grafiche`),children:`Grafiche della serata`}),(0,Z.jsx)(`button`,{className:`chip`,onClick:()=>C(`contatti`),children:`Contatti & Partner`}),(0,Z.jsx)(`button`,{className:`chip`,onClick:()=>C(`report`),children:`Report`}),(0,Z.jsx)(`button`,{className:`chip`,onClick:()=>C(`ricerca`),children:`Ricerca automatica`})]}),(0,Z.jsxs)(`div`,{className:`griglia-campi imp-riquadri`,children:[(0,Z.jsxs)(y,{titolo:`Il tuo accesso`,chiave:`imp.accesso`,riassunto:e,children:[(0,Z.jsxs)(`p`,{style:{fontSize:14.5},children:[`Sei entrato come `,(0,Z.jsx)(`strong`,{children:e}),`.`]}),(0,Z.jsx)(`p`,{className:`piccolo`,children:`Resti collegato su questo dispositivo finché non esci.`}),(0,Z.jsxs)(`button`,{className:`btn btn-piccolo`,style:{justifySelf:`start`},onClick:()=>w(),children:[(0,Z.jsx)(A,{size:15}),` Esci`]})]}),(0,Z.jsx)(y,{titolo:`L’app sul telefono`,chiave:`imp.app`,riassunto:o?`Installata su questo dispositivo`:`Come aggiungerla alla schermata Home`,children:o?(0,Z.jsx)(`p`,{style:{fontSize:14.5},children:`Stai già usando l’app installata.`}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`p`,{className:`aiuto`,children:[(0,Z.jsx)(S,{size:15,style:{verticalAlign:`-3px`}}),` Aprila dal telefono e aggiungila alla schermata Home: avrà la sua icona, come un’app vera.`]}),(0,Z.jsxs)(`ul`,{className:`aiuto`,style:{margin:`8px 0 0`,paddingLeft:18},children:[(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`strong`,{children:`iPhone`}),` (Safari): tocca il tasto Condividi, poi «Aggiungi alla schermata Home».`]}),(0,Z.jsxs)(`li`,{children:[(0,Z.jsx)(`strong`,{children:`Android`}),` (Chrome): menu ⋮ in alto a destra, poi «Installa app».`]})]}),i&&(0,Z.jsx)(`button`,{className:`btn btn-primario btn-piccolo`,style:{marginTop:12},onClick:()=>i.prompt(),children:`Installa su questo dispositivo`})]})}),(0,Z.jsx)(y,{titolo:`Notifiche sul telefono`,chiave:`imp.notifiche`,riassunto:`Quando un lead risponde, anche ad app chiusa`,children:(0,Z.jsx)(`div`,{className:`imp-dentro`,children:(0,Z.jsx)(D,{})})}),(0,Z.jsx)(y,{titolo:`La coda di ogni giorno`,chiave:`imp.coda`,riassunto:`Quante bozze al giorno e a chi vanno`,children:(0,Z.jsx)(`div`,{className:`imp-dentro`,children:(0,Z.jsx)(ie,{})})}),(0,Z.jsx)(y,{titolo:`Assistente`,chiave:`imp.assistente`,riassunto:`Il suo nome, acceso o spento, quanto spende, i tetti`,children:(0,Z.jsx)(`div`,{className:`imp-dentro`,children:(0,Z.jsx)(ae,{})})}),(0,Z.jsx)(y,{titolo:`Agente delle risposte`,chiave:`imp.agente`,riassunto:`Cosa fa e le regole che ha imparato`,children:(0,Z.jsx)(`div`,{className:`imp-dentro`,children:(0,Z.jsx)(oe,{})})}),(0,Z.jsx)(y,{titolo:`Il Postino (bozze Gmail)`,chiave:`imp.postino`,riassunto:`Lo script nel Gmail del teatro: copia il codice`,children:(0,Z.jsx)(`div`,{className:`imp-dentro`,children:(0,Z.jsx)(ce,{})})}),(0,Z.jsx)(y,{titolo:`Sicurezza della posta`,chiave:`imp.posta`,riassunto:`Le email del teatro superano i controlli?`,children:(0,Z.jsx)(`div`,{className:`imp-dentro`,children:(0,Z.jsx)(se,{})})}),(0,Z.jsx)(y,{titolo:`Prezzi e numeri nei messaggi`,chiave:`imp.prezzi`,riassunto:`Le cifre che usano messaggi e risposte`,children:(0,Z.jsx)(`div`,{className:`imp-dentro`,children:(0,Z.jsx)(te,{})})}),(0,Z.jsx)(y,{titolo:`Import dal vecchio CRM`,chiave:`imp.import`,riassunto:`Carica il file preparato da Claude`,children:(0,Z.jsx)(`div`,{className:`imp-dentro`,children:(0,Z.jsx)(ne,{})})}),(0,Z.jsx)(y,{titolo:`Aggiungi contatti da un file`,chiave:`imp.csv`,riassunto:`Un CSV esportato da Excel`,children:(0,Z.jsx)(`div`,{className:`imp-dentro`,children:(0,Z.jsx)(re,{})})}),(0,Z.jsxs)(y,{titolo:`Chi può entrare`,chiave:`imp.utenti`,riassunto:n.length?`${n.length} ${n.length===1?`persona`:`persone`}`:void 0,children:[(0,Z.jsx)(`div`,{className:`lista`,children:n.map(e=>(0,Z.jsxs)(`div`,{className:`fila`,style:{gap:10},children:[(0,Z.jsx)(M,{size:16,style:{color:`var(--brass)`}}),(0,Z.jsxs)(`span`,{style:{fontSize:14.5},children:[(0,Z.jsx)(`strong`,{children:e.nome??e.email}),` · `,e.email]})]},e.email))}),(0,Z.jsx)(`p`,{className:`piccolo`,children:`Per far entrare un collega, chiedi a Claude di aggiungere la sua email all’elenco.`})]}),(0,Z.jsxs)(`p`,{className:`piccolo`,style:{textAlign:`center`,marginTop:6},children:[`Dati salvati in Europa (Francoforte). Entra solo chi è nell’elenco.`,(0,Z.jsx)(`br`,{}),P()]}),(0,Z.jsx)(`p`,{style:{textAlign:`center`},children:(0,Z.jsx)(`button`,{className:`btn btn-piccolo`,onClick:()=>void j(),children:`Ricarica l’app da capo`})})]})]})}function te(){let{condizioni:e,mettiCondizioni:t}=T(),[n,r]=(0,R.useState)(e),[i,a]=(0,R.useState)(!1),[o,s]=(0,R.useState)(null),u=c.some(({chiave:t})=>n[t]!==e[t]);(0,R.useEffect)(()=>r(e),[e]);async function d(e){e.preventDefault();let r=Object.fromEntries(Object.entries(n).map(([e,t])=>[e,t.trim()]));a(!0),s(null);try{await p(r),t(r),l(`Salvato: i prossimi messaggi usano questi dati`)}catch{s(`Non riesco a salvarli, riprova.`)}finally{a(!1)}}return(0,Z.jsxs)(`form`,{className:`blocco griglia-campi`,onSubmit:d,children:[(0,Z.jsx)(`div`,{className:`etichetta`,style:{marginBottom:0},children:`Prezzi e numeri nei messaggi`}),(0,Z.jsx)(`p`,{className:`aiuto`,children:`Il generatore di messaggi li prende da qui. Se cambia un prezzo o una percentuale, lo correggi qui e basta. Un campo vuoto = la frase si scrive senza cifra (es. «tariffa netta riservata»).`}),(0,Z.jsx)(`div`,{className:`griglia-campi due`,children:c.map(({chiave:e,etichetta:t,esempio:i})=>(0,Z.jsxs)(`label`,{className:`campo`,children:[(0,Z.jsx)(`span`,{children:t}),(0,Z.jsx)(`input`,{className:`input`,value:n[e],placeholder:i,onChange:t=>r({...n,[e]:t.target.value})})]},e))}),(0,Z.jsx)(`button`,{className:`btn btn-primario`,type:`submit`,disabled:i||!u,style:{justifySelf:`start`},children:i?`Salvo…`:`Salva`}),(0,Z.jsx)(`p`,{className:`piccolo`,children:`Restano nel database, visibili solo a chi entra. Nel codice pubblico non c’è nessuna cifra.`}),o&&(0,Z.jsx)(`div`,{className:`errore-box`,role:`alert`,children:o})]})}function ne(){let{ricarica:e}=T(),[t,n]=(0,R.useState)(null),[r,i]=(0,R.useState)(``),[a,o]=(0,R.useState)(null),[s,c]=(0,R.useState)(null),[u,d]=(0,R.useState)(null),[f,p]=(0,R.useState)(!1);async function m(e){let t=e.target.files?.[0];if(e.target.value=``,t){d(null),c(null);try{let e=JSON.parse(await t.text());if(!e||typeof e!=`object`||!(`versione`in e))throw Error();n(e),i(t.name)}catch{n(null),d(`Questo file non è un pacchetto di import valido.`)}}}async function h(){if(t){p(!0),d(null);try{let r=await q(t,o);c(r),n(null),await e(),l(`Import completato`)}catch(e){d(`Import interrotto: ${e instanceof Error?e.message:`errore sconosciuto`}. Puoi rilanciarlo: quello già entrato non viene duplicato.`)}finally{p(!1),o(null)}}}return(0,Z.jsxs)(`section`,{className:`blocco griglia-campi`,children:[(0,Z.jsx)(`div`,{className:`etichetta`,style:{marginBottom:0},children:`Import dal vecchio CRM`}),(0,Z.jsx)(`p`,{className:`aiuto`,children:`Carica il file di import preparato da Claude: porta dentro lead, storia dei contatti, messaggi pronti e rubrica. Si può rilanciare senza creare doppioni.`}),(0,Z.jsxs)(`label`,{className:`btn btn-piccolo`,style:{justifySelf:`start`},children:[(0,Z.jsx)(L,{size:15}),` Scegli il file .json`,(0,Z.jsx)(`input`,{type:`file`,accept:`.json,application/json`,onChange:m,hidden:!0})]}),t&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`p`,{style:{fontSize:14.5},children:[(0,Z.jsx)(`strong`,{children:r}),`: `,t.leads?.length??0,` lead, `,t.interazioni?.length??0,` interazioni, `,t.bozze?.length??0,` messaggi, `,t.contatti?.length??0,` contatti.`]}),(0,Z.jsx)(`button`,{className:`btn btn-primario`,onClick:h,disabled:f,children:f?`Importo…`:`Importa adesso`})]}),a&&(0,Z.jsx)(`p`,{className:`piccolo`,role:`status`,children:a}),s&&(0,Z.jsxs)(`p`,{style:{fontSize:14.5},role:`status`,children:[`Fatto: `,s.leads,` lead, `,s.interazioni,` interazioni, `,s.bozze,` messaggi, `,s.contatti,` contatti nuovi`,s.contattiSaltati?` (${s.contattiSaltati} erano già in rubrica)`:``,`.`]}),u&&(0,Z.jsx)(`div`,{className:`errore-box`,role:`alert`,children:u})]})}function re(){let{ricarica:e}=T(),[t,r]=(0,R.useState)(null),[i,a]=(0,R.useState)(``),[o,s]=(0,R.useState)(`hotel`),[c,u]=(0,R.useState)(``),[d,f]=(0,R.useState)(null),[p,m]=(0,R.useState)(null),[h,g]=(0,R.useState)(!1),_=()=>t?X(t,o,c.trim()||null).contatti:[];(0,R.useEffect)(()=>{if(!t)return;let{contatti:e,colonne:n}=X(t,o,c.trim()||null);G(e).then(({nuovi:t})=>f({totale:e.length,nuovi:t.length,colonne:n})).catch(()=>f({totale:e.length,nuovi:e.length,colonne:n}))},[t,o,c]);async function v(e){let t=e.target.files?.[0];if(e.target.value=``,!t)return;m(null);let n=J(await t.text());if(n.length<2){m(`Il file sembra vuoto.`);return}r(n),a(t.name)}async function y(){g(!0);try{let t=await K(_(),()=>{});l(`${t.inseriti} contatti aggiunti${t.saltati?`, ${t.saltati} già presenti`:``}`),r(null),f(null),await e()}catch(e){m(e instanceof Error?e.message:`Import non riuscito.`)}finally{g(!1)}}return(0,Z.jsxs)(`section`,{className:`blocco griglia-campi`,children:[(0,Z.jsx)(`div`,{className:`etichetta`,style:{marginBottom:0},children:`Aggiungi contatti da un file`}),(0,Z.jsx)(`p`,{className:`aiuto`,children:`Un file CSV (anche esportato da Excel) con colonne come EMAIL, NOME, HOTEL o AZIENDA, RUOLO, TELEFONO. I contatti già presenti vengono saltati.`}),(0,Z.jsxs)(`label`,{className:`btn btn-piccolo`,style:{justifySelf:`start`},children:[(0,Z.jsx)(L,{size:15}),` Scegli il file .csv`,(0,Z.jsx)(`input`,{type:`file`,accept:`.csv,text/csv`,onChange:v,hidden:!0})]}),t&&d&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`p`,{style:{fontSize:14.5},children:[(0,Z.jsx)(`strong`,{children:i}),`: `,d.totale,` righe, di cui `,(0,Z.jsxs)(`strong`,{children:[d.nuovi,` nuove`]}),`. Colonne riconosciute: `,d.colonne.join(`, `)||`nessuna`,`.`]}),(0,Z.jsxs)(`div`,{className:`griglia-campi due`,children:[(0,Z.jsxs)(`label`,{className:`campo`,children:[(0,Z.jsx)(`span`,{children:`Categoria`}),(0,Z.jsx)(`select`,{className:`input`,value:o,onChange:e=>s(e.target.value),children:n.map(e=>(0,Z.jsx)(`option`,{value:e.key,children:e.label},e.key))})]}),(0,Z.jsxs)(`label`,{className:`campo`,children:[(0,Z.jsx)(`span`,{children:`Nome della lista (facoltativo)`}),(0,Z.jsx)(`input`,{className:`input`,value:c,onChange:e=>u(e.target.value),placeholder:`es. hotel 3 stelle ottobre`})]})]}),(0,Z.jsx)(`button`,{className:`btn btn-primario`,onClick:y,disabled:h||!d.nuovi,children:h?`Aggiungo…`:`Aggiungi ${d.nuovi} contatti`})]}),p&&(0,Z.jsx)(`div`,{className:`errore-box`,role:`alert`,children:p})]})}function ie(){let{coda:e,mettiCoda:t}=T(),[n,r]=(0,R.useState)(String(e.quanti)),[a,o]=(0,R.useState)(String(e.tetto)),[s,c]=(0,R.useState)(!1),u=Number(n)!==e.quanti||Number(a)!==e.tetto;async function d(){let i=Math.min(60,Math.max(1,Math.trunc(Number(n))||10));c(!0);try{let n=Math.min(100,Math.max(5,Math.trunc(Number(a))||30)),s={quanti:i,verticali:e.verticali,tetto:n};await g(s),t(s),r(String(i)),o(String(n)),l(`Coda aggiornata`)}catch{l(`Non riesco a salvare, riprova`)}c(!1)}return(0,Z.jsxs)(`section`,{className:`blocco griglia-campi`,children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`div`,{className:`etichetta`,children:`La coda di ogni giorno`}),(0,Z.jsx)(`p`,{className:`aiuto`,children:`In «Oggi» trovi un lead alla volta, con il messaggio già pronto. Qui scegli quanti ne prepari al giorno.`})]}),(0,Z.jsxs)(`label`,{className:`campo`,style:{maxWidth:220},children:[(0,Z.jsx)(`span`,{children:`Bozze al giorno`}),(0,Z.jsx)(`input`,{className:`input`,type:`number`,inputMode:`numeric`,min:1,max:60,value:n,onChange:e=>r(e.target.value)})]}),(0,Z.jsxs)(`label`,{className:`campo`,style:{maxWidth:320},children:[(0,Z.jsx)(`span`,{children:`Massimo di email inviate al giorno`}),(0,Z.jsx)(`input`,{className:`input`,type:`number`,inputMode:`numeric`,min:5,max:100,value:a,onChange:e=>o(e.target.value)}),(0,Z.jsx)(`span`,{className:`piccolo`,children:`Primi contatti e follow-up insieme. Con un Gmail giovane, oltre 30 al giorno con testi simili si rischia lo spam.`})]}),(0,Z.jsxs)(`p`,{className:`piccolo`,children:[`Ricevono email solo le categorie dell’obiettivo, le stesse che cerca la Ricerca:`,` `,(0,Z.jsx)(`strong`,{children:e.verticali.length?e.verticali.map(e=>i[e]??e).join(`, `):`tutte (nessuna scelta nella Ricerca)`}),`. Si cambiano nella sezione Ricerca, così ricerca e messaggi restano sullo stesso obiettivo.`]}),(0,Z.jsx)(`button`,{className:`btn btn-primario btn-piccolo`,style:{justifySelf:`start`},onClick:d,disabled:!u||s,children:s?`Salvo…`:`Salva`})]})}var $=e=>`${e.toFixed(2).replace(`.`,`,`)} $`;function ae(){let[e,n]=(0,R.useState)(void 0),[r,i]=(0,R.useState)(``),[a,o]=(0,R.useState)(``),[s,c]=(0,R.useState)(``),[u,d]=(0,R.useState)(``),[f,p]=(0,R.useState)(!1),m=()=>t().then(e=>{n(e),e&&(i(String(e.config.tetto_giorno_usd)),o(String(e.config.tetto_mese_usd)),c(String(e.config.tetto_nota_usd??3)),d(String(e.config.nome??``)))}).catch(()=>n(null));(0,R.useEffect)(()=>{m()},[]);async function h(t,r){if(e){p(!0);try{let i={...e.config,...t};await v(i),n({...e,config:i}),l(r)}catch{l(`Non riesco a salvare, riprova`)}finally{p(!1)}}}function g(){let e=Number(r.replace(`,`,`.`)),t=Number(a.replace(`,`,`.`)),n=Number(s.replace(`,`,`.`));if(!(e>0)||!(t>0)||e>t)return l(`Il tetto del giorno deve essere più basso di quello del mese`);if(!(n>0)||n>e)return l(`Il tetto per una richiesta deve essere più basso di quello del giorno`);h({tetto_giorno_usd:e,tetto_mese_usd:t,tetto_nota_usd:n},`Tetti salvati`)}async function _(){let e=u.trim().replace(/\s+/g,` `).slice(0,30);await h({nome:e||void 0},e?`Da adesso si chiama ${e}`:`Nome tolto: si chiama «Assistente»`),ee(e)}if(e===void 0)return(0,Z.jsx)(`p`,{className:`piccolo`,children:`Carico…`});if(!e)return(0,Z.jsx)(`p`,{className:`piccolo`,children:`Non riesco a leggere lo stato dell’assistente.`});let{config:y,spesa:b,guasto:x,google:S}=e,C=r!==String(y.tetto_giorno_usd)||a!==String(y.tetto_mese_usd)||s!==String(y.tetto_nota_usd??3),w=u.trim()!==String(y.nome??``).trim();return(0,Z.jsxs)(`section`,{className:`blocco griglia-campi`,children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsxs)(`div`,{className:`etichetta`,children:[(0,Z.jsx)(O,{size:15,style:{verticalAlign:`-3px`}}),` `,String(y.nome??``).trim()||`Assistente`]}),(0,Z.jsx)(`p`,{className:`aiuto`,children:`Legge ogni messaggio che gli scrivi nella chat appena lo mandi e lo lavora sul server, anche col PC spento: risponde, prepara le bozze Gmail, mette le cose in calendario, aggiorna lead, Cruscotto e documenti su Drive. Non invia mai niente. Se si ferma (chiave o credito) i messaggi tornano al giro di sicurezza del PC.`}),(0,Z.jsx)(`p`,{className:`aiuto`,children:`Lavora in squadra: chi parla con te e fa le cose è un modello veloce e preciso (Sonnet); i ragionamenti difficili e le email delicate passano al modello più capace (Opus); ogni email per clienti e partner la scrive uno scrittore dedicato, con le regole del teatro. Le regole ferme (nomi vietati, telefono, niente invii) le controlla il programma, non l’intelligenza artificiale.`})]}),(0,Z.jsxs)(`div`,{className:`fila`,style:{gap:10,flexWrap:`wrap`,alignItems:`end`},children:[(0,Z.jsxs)(`label`,{className:`campo`,style:{maxWidth:260},children:[(0,Z.jsx)(`span`,{children:`Il suo nome`}),(0,Z.jsx)(`input`,{className:`input`,value:u,onChange:e=>d(e.target.value),placeholder:`Assistente`,maxLength:30})]}),(0,Z.jsx)(`button`,{className:`btn btn-piccolo`,disabled:!w||f,onClick:_,children:`Salva il nome`})]}),(0,Z.jsxs)(`div`,{className:`fila`,style:{gap:10,flexWrap:`wrap`},children:[(0,Z.jsx)(`span`,{"aria-hidden":!0,style:{width:10,height:10,borderRadius:99,background:y.attivo?`var(--ok)`:`var(--muted)`}}),(0,Z.jsx)(`strong`,{style:{fontSize:15},children:y.attivo?`Acceso`:`Spento`}),(0,Z.jsx)(`button`,{className:`btn btn-piccolo ${y.attivo?``:`btn-primario`}`,disabled:f,onClick:()=>y.attivo?window.confirm(`Spengo l’assistente? Le note torneranno al giro del PC, più lento.`)&&h({attivo:!1},`Assistente spento`):h({attivo:!0},`Assistente acceso`),children:y.attivo?`Spegni`:`Accendi`})]}),x&&(0,Z.jsx)(`div`,{className:`nota-box`,children:(0,Z.jsxs)(`span`,{children:[(0,Z.jsx)(`strong`,{children:`Ultimo intoppo`}),` (`,new Date(x.quando).toLocaleString(`it-IT`,{dateStyle:`short`,timeStyle:`short`}),`): `,x.azione,x.motivo?` · ${x.motivo.slice(0,160)}`:``]})}),(0,Z.jsxs)(`div`,{className:`fila`,style:{gap:10,flexWrap:`wrap`,fontSize:14.5},children:[(0,Z.jsx)(`span`,{"aria-hidden":!0,style:{width:10,height:10,borderRadius:99,background:S?`var(--ok)`:`var(--muted)`}}),S?(0,Z.jsxs)(`span`,{children:[(0,Z.jsx)(`strong`,{children:`Posta e Drive collegati`}),(0,Z.jsxs)(`span`,{className:`piccolo`,children:[` `,`· `,S.richieste_24h,` `,S.richieste_24h===1?`richiesta`:`richieste`,` nelle ultime 24 ore`,S.errore?` · ultimo errore: ${String(S.errore.errore??``).slice(0,120)}`:``]})]}):(0,Z.jsxs)(`span`,{children:[(0,Z.jsx)(`strong`,{children:`Posta e Drive non ancora collegati`}),(0,Z.jsx)(`span`,{className:`piccolo`,children:` · si collegano dal riquadro «Il Postino (bozze Gmail)» qui sotto`})]})]}),(0,Z.jsxs)(`div`,{className:`fila`,style:{gap:18,flexWrap:`wrap`,fontSize:14.5},children:[(0,Z.jsxs)(`span`,{children:[`Oggi `,(0,Z.jsx)(`strong`,{children:$(b.oggi)}),` `,(0,Z.jsxs)(`span`,{className:`piccolo`,children:[`su `,$(y.tetto_giorno_usd)]})]}),(0,Z.jsxs)(`span`,{children:[`Questo mese `,(0,Z.jsx)(`strong`,{children:$(b.mese)}),` `,(0,Z.jsxs)(`span`,{className:`piccolo`,children:[`su `,$(y.tetto_mese_usd)]})]}),(0,Z.jsxs)(`span`,{className:`piccolo`,children:[b.note_mese,` `,b.note_mese===1?`nota lavorata`:`note lavorate`,` nel mese`]})]}),(0,Z.jsxs)(`div`,{className:`fila`,style:{gap:10,flexWrap:`wrap`,alignItems:`end`},children:[(0,Z.jsxs)(`label`,{className:`campo`,style:{maxWidth:140},children:[(0,Z.jsx)(`span`,{children:`Tetto al giorno ($)`}),(0,Z.jsx)(`input`,{className:`input`,inputMode:`decimal`,value:r,onChange:e=>i(e.target.value)})]}),(0,Z.jsxs)(`label`,{className:`campo`,style:{maxWidth:140},children:[(0,Z.jsx)(`span`,{children:`Tetto al mese ($)`}),(0,Z.jsx)(`input`,{className:`input`,inputMode:`decimal`,value:a,onChange:e=>o(e.target.value)})]}),(0,Z.jsxs)(`label`,{className:`campo`,style:{maxWidth:170},children:[(0,Z.jsx)(`span`,{children:`Tetto per richiesta ($)`}),(0,Z.jsx)(`input`,{className:`input`,inputMode:`decimal`,value:s,onChange:e=>c(e.target.value)})]}),(0,Z.jsx)(`button`,{className:`btn btn-piccolo`,disabled:!C||f,onClick:g,children:`Salva i tetti`})]}),(0,Z.jsxs)(`p`,{className:`piccolo`,children:[`Spesa in dollari, la valuta in cui fattura Anthropic. Se un tetto arriva a metà lavoro, l’assistente si ferma in ordine e ti dice cosa ha fatto e cosa resta: scrivigli «continua» e riparte da lì (il giorno dopo, per il tetto del giorno).`,typeof y.chiave_scade==`string`&&` La chiave API «${String(y.chiave_nome??``)}» scade il ${new Date(y.chiave_scade).toLocaleDateString(`it-IT`)}: un mese prima arriva un avviso per rinnovarla.`]})]})}function oe(){let[e,t]=(0,R.useState)(null);(0,R.useEffect)(()=>{a().then(t).catch(()=>t([]))},[]);async function n(n){if(!e||!window.confirm(`Tolgo questa regola? L’agente non la userà più.`))return;let r=e.filter((e,t)=>t!==n);try{await u(r),t(r),l(`Regola tolta`)}catch{l(`Non riesco a salvare, riprova`)}}return(0,Z.jsxs)(`section`,{className:`blocco griglia-campi`,children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsxs)(`div`,{className:`etichetta`,children:[(0,Z.jsx)(O,{size:15,style:{verticalAlign:`-3px`}}),` Agente delle risposte`]}),(0,Z.jsx)(`p`,{className:`aiuto`,children:`Ogni 2 ore, dalle 8:30 alle 20:30, legge le risposte dei lead con tutta la conversazione e scrive la risposta: la trovi tra le bozze di Gmail, sotto il loro messaggio. Non invia mai niente. Eventi privati e preventivi li segnala per Matteo. Quando correggi una sua bozza prima di inviarla, impara la differenza: qui sotto le regole che ha ricavato.`})]}),e===null?(0,Z.jsx)(`p`,{className:`piccolo`,children:`Carico…`}):e.length?(0,Z.jsx)(`div`,{className:`lista`,children:e.map((e,t)=>(0,Z.jsxs)(`div`,{className:`fila`,style:{justifyContent:`space-between`,gap:10},children:[(0,Z.jsxs)(`span`,{style:{fontSize:14},children:[e.regola,e.il?(0,Z.jsxs)(`span`,{className:`piccolo`,children:[` · `,e.il]}):null]}),(0,Z.jsx)(`button`,{className:`btn-testo`,onClick:()=>n(t),"aria-label":`Togli questa regola`,children:`Togli`})]},`${t}-${e.regola}`))}):(0,Z.jsx)(`p`,{className:`piccolo`,children:`Ancora nessuna regola: le impara dalle prime bozze che correggi e invii.`})]})}function se(){let[e,t]=(0,R.useState)(void 0);(0,R.useEffect)(()=>{m().then(t).catch(()=>t(null))},[]);let n=(e?.rapporti??[]).flatMap(e=>e.righe.map(t=>({...t,org:e.org}))),r=n.reduce((e,t)=>e+t.n,0),i=n.filter(e=>e.dkim===`pass`||e.spf===`pass`).reduce((e,t)=>e+t.n,0),a=n.filter(e=>e.dkim!==`pass`&&e.spf!==`pass`),o=r?Math.round(i/r*100):0,s=e?.rapporti.map(e=>e.da).filter(Boolean).sort()[0];return(0,Z.jsxs)(`section`,{className:`blocco griglia-campi`,children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`div`,{className:`etichetta`,children:`Sicurezza della posta`}),(0,Z.jsxs)(`p`,{className:`aiuto`,children:[`Google e Microsoft ogni giorno ti mandano un resoconto (i messaggi «Report Domain» che arrivano in info@): dicono quanti messaggi spediti a nome di `,(0,Z.jsx)(`strong`,{children:`teatronazionalefirenze.it`}),` hanno superato i controlli anti-falsificazione. Più è alto, meglio le tue email arrivano in posta e non nello spam.`]})]}),e===void 0?(0,Z.jsx)(`p`,{className:`piccolo`,children:`Carico…`}):!e||!r?(0,Z.jsx)(`p`,{className:`piccolo`,children:`Ancora nessun dato: compare dopo che il Postino aggiornato ha letto i primi resoconti.`}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{className:`fila`,style:{gap:10},children:[(0,Z.jsx)(N,{size:22,style:{color:o>=95?`var(--ok)`:`var(--warn)`}}),(0,Z.jsxs)(`span`,{style:{fontSize:15},children:[(0,Z.jsxs)(`strong`,{children:[o,`%`]}),` dei `,r,` messaggi `,s?`dal ${s} `:``,`ha superato i controlli.`]})]}),a.length>0&&(0,Z.jsx)(`div`,{className:`nota-box`,children:(0,Z.jsxs)(`span`,{children:[a.reduce((e,t)=>e+t.n,0),` messaggi non hanno superato i controlli`,a.slice(0,3).map(e=>` · ${e.org??`provider`} (${e.ip??`indirizzo sconosciuto`}, ${e.n})`),`. Può essere un servizio che spedisce a tuo nome senza essere configurato, oppure qualcuno che falsifica il dominio.`]})})]})]})}function ce(){let[t,n]=(0,R.useState)(void 0),[i,a]=(0,R.useState)(null);(0,R.useEffect)(()=>{r(30).then(e=>n(e.some(e=>e.gmail_stato===`in_gmail`||e.gmail_stato===`inviata`))).catch(()=>n(void 0)),o().then(e=>a(e?.versione??null)).catch(()=>{})},[]);let s=F(i);return(0,Z.jsxs)(`section`,{className:`blocco griglia-campi`,children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`div`,{className:`etichetta`,children:`Il Postino (bozze Gmail)`}),(0,Z.jsxs)(`p`,{className:`aiuto`,children:[`È lo script nel Gmail del teatro che trasforma i messaggi preparati qui in `,(0,Z.jsx)(`strong`,{children:`vere bozze di Gmail`}),`, e che registra da solo gli invii. Lavora anche quando Claude non c’è. Va aggiornato `,(0,Z.jsx)(`strong`,{children:`una sola volta`}),`.`]})]}),(0,Z.jsxs)(`p`,{style:{fontSize:14},children:[`Stato:`,` `,s===`da_rincollare`?(0,Z.jsxs)(`strong`,{style:{color:`var(--warn)`},children:[`da aggiornare (nel Gmail c’è la versione `,i,`, qui la `,E,`)`]}):s===`app_vecchia`?(0,Z.jsxs)(`strong`,{style:{color:`var(--warn)`},children:[`il Gmail ha già la versione `,i,`: questa app è vecchia, chiudila e riaprila prima di copiare`]}):t===void 0?`non lo so ancora`:t?(0,Z.jsxs)(`strong`,{style:{color:`var(--ok)`},children:[`aggiornato e attivo ✓`,s===`uguale`?` (versione ${i})`:``]}):(0,Z.jsx)(`strong`,{style:{color:`var(--warn)`},children:`non ancora aggiornato`})]}),(0,Z.jsxs)(`details`,{children:[(0,Z.jsx)(`summary`,{style:{cursor:`pointer`,fontWeight:700,fontSize:14},children:`Come si aggiorna (5 passi)`}),(0,Z.jsxs)(`ol`,{className:`aiuto`,style:{margin:`10px 0 0`,paddingLeft:20,display:`grid`,gap:6},children:[(0,Z.jsxs)(`li`,{children:[`Qui sotto tocca `,(0,Z.jsx)(`strong`,{children:`Copia il codice`}),`.`]}),(0,Z.jsxs)(`li`,{children:[`Apri `,(0,Z.jsx)(`strong`,{children:`script.google.com`}),` con l’account `,(0,Z.jsx)(`em`,{children:`teatronazionalefirenze@gmail.com`}),` e il progetto del Postino.`]}),(0,Z.jsxs)(`li`,{children:[`Nel file di codice seleziona tutto, cancella e `,(0,Z.jsx)(`strong`,{children:`incolla`}),`. Premi il dischetto per salvare.`]}),(0,Z.jsxs)(`li`,{children:[`In alto scegli la funzione `,(0,Z.jsx)(`strong`,{children:`installa`}),` e premi `,(0,Z.jsx)(`strong`,{children:`Esegui`}),`. Google chiede il permesso: accetta tutto.`]}),(0,Z.jsxs)(`li`,{children:[`Collegamento con posta e Drive. `,(0,Z.jsx)(`strong`,{children:`La prima volta:`}),` in alto a destra `,(0,Z.jsx)(`strong`,{children:`Distribuisci → Nuovo deployment`}),`, tipo`,(0,Z.jsx)(`strong`,{children:` App web`}),`, Esegui come `,(0,Z.jsx)(`strong`,{children:`Me`}),`, Chi ha accesso `,(0,Z.jsx)(`strong`,{children:`Chiunque`}),` → Distribuisci, poi apri il link che finisce con `,(0,Z.jsx)(`strong`,{children:`/exec`}),`: deve dire «Collegamento con Google attivo». `,(0,Z.jsx)(`strong`,{children:`Le volte dopo:`}),` Distribuisci → Gestisci deployment → matita → Versione `,(0,Z.jsx)(`strong`,{children:`Nuova versione`}),` → Distribuisci.`]})]})]}),(0,Z.jsxs)(`button`,{className:`btn btn-piccolo`,style:{justifySelf:`start`},onClick:()=>{if(s===`app_vecchia`){k(),l(`Questa app è vecchia: chiudila e riaprila prima di copiare il Postino`,{tono:`errore`,dettaglio:`Nel Gmail gira già la versione ${i}, questa pagina ha la ${E}.`});return}e(z,`Codice copiato: incollalo nello script`)},disabled:s===`app_vecchia`,children:[(0,Z.jsx)(b,{size:15}),` Copia il codice`]})]})}export{Q as Impostazioni};