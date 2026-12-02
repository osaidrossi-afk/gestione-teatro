// Pagina «Grafiche della serata»: chi prepara la serata (anche dal telefono) scrivono artisti e programma; le grafiche si disegnano qui,
// nel browser, sugli sfondi esportati da Canva (grafiche/render.js + modelli.js). Niente si manda a servizi esterni:
// i dati della serata passano solo dalle funzioni del database (chiave nell'indirizzo, dopo «#», come catering.html).
(function () {
  var RPC = 'https://fcarfyibyhmgpvxdwxvl.supabase.co/rest/v1/rpc/'
  var APIKEY = 'sb_publishable_Q4d6rxfR-VnNOf1mZmHSLw_nvwG8ohC'
  var partiHash = decodeURIComponent((location.hash || '').replace(/^#/, '')).split('&')
  var chiave = partiHash[0]
  var dataDaLink = (partiHash.filter(function (p) { return /^d=\d{4}-\d{2}-\d{2}$/.test(p) })[0] || '').slice(2)
  var vistaSemplice = partiHash.indexOf('v=semplice') !== -1
  // Vista «solo scarica» (link dell'app per il teatro): la serata del link presa dal database, mai dalla bozza del browser; non salva nulla.
  var soloScarica = partiHash.indexOf('v=scarica') !== -1 && !!dataDaLink
  var $ = function (id) { return document.getElementById(id) }
  var T = window.GRAFICHE_TESTI
  var tabCorrente = 'esterni'
  var gettone = 0
  var attesaAnteprima = null
  var attesaSalva = null
  var ultimoSalvato = ''
  var caricando = false
  var statoSerata = 'bozza'
  var BOZZA = 'grafiche-bozza-4'
  // la serata che si vede: il suo giorno (anche mentre si sta scegliendo un altro giorno nel campo), se è nel database e quando è stata salvata
  var dataAperta = ''
  var esisteNelDb = false
  var salvataAlle = null
  var partenzaDa = ''

  var TABS = [
    { id: 'esterni', nome: 'Esterni', file: 'esterni', modello: function () { return 'esterni' } },
    { id: 'ledwall', nome: 'Ledwall', file: 'ledwall-tappo', modello: function () { return 'ledwall' } },
    { id: 'ledwall-grazie', nome: 'Ledwall · ringraziamento', file: 'ledwall-ringraziamento', modello: function () { return 'ledwall-grazie' } },
    { id: 'interni', nome: 'Interni', file: 'interni', modello: function () { return 'interni' } },
  ]

  function el(tag, classe, testo) {
    var e = document.createElement(tag)
    if (classe) e.className = classe
    if (testo != null) e.textContent = testo
    return e
  }

  function oggiIso() {
    var d = new Date()
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
  }

  function chiamata(nome, corpo) {
    return fetch(RPC + nome, {
      method: 'POST',
      headers: { apikey: APIKEY, Authorization: 'Bearer ' + APIKEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo),
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status === 400 || r.status === 401 || r.status === 403 ? 'chiave' : 'rete')
      return r.json()
    })
  }

  // ---------- elenco del programma ----------
  var elenco

  function campo(classe, etichetta, segnaposto, lista, valore) {
    var w = el('div')
    w.appendChild(el('label', null, etichetta))
    var inp = el('input', classe)
    inp.setAttribute('autocomplete', 'off')
    if (lista) inp.setAttribute('list', lista)
    inp.placeholder = segnaposto
    inp.value = valore || ''
    inp.setAttribute('aria-label', etichetta)
    w.appendChild(inp)
    return w
  }

  function bottone(testo, etichetta, azione, classe) {
    var b = el('button', classe, testo)
    b.type = 'button'
    b.setAttribute('aria-label', etichetta)
    b.addEventListener('click', azione)
    return b
  }

  // Ogni brano si legge in una riga (titolo, opera e autore) e si apre con un tocco per correggerlo: così il programma
  // si vede tutto insieme, come sulla grafica. I brani ancora vuoti restano aperti, pronti da scrivere.
  function creaVoce(v) {
    var tipo = v.tipo === 'solo' || v.tipo === 'intervallo' ? v.tipo : 'brano'
    var d = el('div', 'voce ' + (tipo === 'solo' ? 'solo-piano' : tipo))
    d.dataset.tipo = tipo
    var testa = el('div', 'testa')
    var maniglia = el('button', 'maniglia', '☰')
    maniglia.type = 'button'
    maniglia.setAttribute('aria-label', 'Trascina per spostare (oppure usa le frecce)')
    testa.appendChild(maniglia)
    testa.appendChild(el('span', 'titolo-voce', tipo === 'solo' ? 'SOLO PIANOFORTE' : tipo === 'intervallo' ? 'INTERVALLO' : 'BRANO'))
    testa.appendChild(bottone('▲', 'Sposta su', function () { sposta(d, -1) }))
    testa.appendChild(bottone('▼', 'Sposta giù', function () { sposta(d, 1) }))
    if (tipo !== 'intervallo') testa.appendChild(bottone('✕', 'Togli', function () { d.remove(); rinumera(); cambiato() }))
    d.appendChild(testa)
    if (tipo === 'intervallo') {
      d.appendChild(el('p', 'intervallo-nota', 'Interval Drink · Jazz Bar Open. Qui finisce la prima parte.'))
    } else {
      var riass = el('button', 'riassunto')
      riass.type = 'button'
      riass.setAttribute('aria-expanded', 'false')
      riass.appendChild(el('span', 'r-titolo'))
      riass.appendChild(el('span', 'r-sotto'))
      riass.appendChild(el('span', 'r-modifica', '✎ Tocca per correggere'))
      riass.addEventListener('click', function () { apriVoce(d, true, true) })
      d.appendChild(riass)
      var campi = el('div', 'campi')
      if (tipo === 'brano') {
        campi.appendChild(campo('titolo', 'Titolo', 'titolo del brano', 'lista-titoli', v.titolo))
        var coppia = el('div', 'coppia')
        coppia.appendChild(campo('opera', 'Opera o genere', 'es. from … oppure Romance for voice and piano', 'lista-opere', v.opera))
        coppia.appendChild(campo('autore', 'Autore', 'nome e cognome dell’autore', 'lista-autori', v.autore))
        campi.appendChild(coppia)
      } else {
        var w = el('div')
        w.appendChild(el('label', null, 'Come si legge nella grafica'))
        var t = el('textarea', 'testo-solo')
        t.rows = 2
        t.value = v.testo || 'Piano Solo'
        t.setAttribute('aria-label', 'Testo del pezzo solo per pianoforte')
        w.appendChild(t)
        campi.appendChild(w)
      }
      var fatto = el('button', 'fatto', 'Fatto')
      fatto.type = 'button'
      fatto.addEventListener('click', function () { apriVoce(d, false); riass.focus() })
      campi.appendChild(fatto)
      d.appendChild(campi)
      aggiornaRiassunto(d)
      if (tipo === 'brano' && !String(v.titolo || '').trim()) apriVoce(d, true, false)
    }
    pronteManiglia(d, maniglia)
    return d
  }

  function apriVoce(d, aperta, fuoco) {
    d.classList.toggle('aperta', !!aperta)
    var r = d.querySelector('.riassunto')
    if (r) r.setAttribute('aria-expanded', aperta ? 'true' : 'false')
    if (aperta && fuoco) { var primo = d.querySelector('.campi input, .campi textarea'); if (primo) primo.focus() }
    if (!aperta) aggiornaRiassunto(d)
  }

  function aggiornaRiassunto(d) {
    var r = d.querySelector('.riassunto')
    if (!r) return
    var titolo, sotto
    if (d.dataset.tipo === 'solo') {
      titolo = 'Pezzo solo pianoforte'
      sotto = String(d.querySelector('.testo-solo').value || '').trim().replace(/\s*\n\s*/g, ' · ')
    } else {
      titolo = String(d.querySelector('.titolo').value || '').trim()
      sotto = [d.querySelector('.opera').value, d.querySelector('.autore').value].map(function (x) { return String(x || '').trim() }).filter(Boolean).join(' · ')
    }
    r.classList.toggle('r-vuoto', !titolo)
    r.querySelector('.r-titolo').textContent = titolo || 'Brano senza titolo'
    r.querySelector('.r-sotto').textContent = sotto
    r.querySelector('.r-sotto').hidden = !sotto
    r.setAttribute('aria-label', (titolo || 'Brano senza titolo') + (sotto ? ', ' + sotto : '') + '. Tocca per correggere')
  }

  function sposta(voce, verso) {
    var altro = verso < 0 ? voce.previousElementSibling : voce.nextElementSibling
    if (!altro) return
    if (verso < 0) elenco.insertBefore(voce, altro)
    else elenco.insertBefore(altro, voce)
    rinumera()
    cambiato()
    voce.querySelector('.testa button:nth-child(' + (verso < 0 ? 3 : 4) + ')').focus()
  }

  // Trascinamento con il dito o con il mouse (sulla maniglia ☰)
  function pronteManiglia(voce, maniglia) {
    var attivo = false
    maniglia.addEventListener('pointerdown', function (e) {
      attivo = true
      voce.classList.add('trascinata')
      try { maniglia.setPointerCapture(e.pointerId) } catch (x) {}
      e.preventDefault()
    })
    maniglia.addEventListener('pointermove', function (e) {
      if (!attivo) return
      var altre = Array.prototype.filter.call(elenco.children, function (c) { return c !== voce })
      var prima = null
      for (var i = 0; i < altre.length; i++) {
        var r = altre[i].getBoundingClientRect()
        if (e.clientY < r.top + r.height / 2) { prima = altre[i]; break }
      }
      if (prima) { if (voce.nextElementSibling !== prima) elenco.insertBefore(voce, prima) }
      else if (voce !== elenco.lastElementChild) elenco.appendChild(voce)
      if (e.clientY < 70) window.scrollBy(0, -14)
      else if (e.clientY > window.innerHeight - 70) window.scrollBy(0, 14)
    })
    function fine() {
      if (!attivo) return
      attivo = false
      voce.classList.remove('trascinata')
      rinumera()
      cambiato()
    }
    maniglia.addEventListener('pointerup', fine)
    maniglia.addEventListener('pointercancel', fine)
  }

  function rinumera() {
    var n = 0
    Array.prototype.forEach.call(elenco.children, function (c) {
      if (c.dataset.tipo === 'brano') { n++; c.querySelector('.titolo-voce').textContent = 'BRANO ' + n }
    })
  }

  function scriviVoci(voci) {
    elenco.textContent = ''
    var conIntervallo = voci.some(function (v) { return v.tipo === 'intervallo' })
    if (!conIntervallo) {
      var meta = Math.ceil(voci.length / 2)
      voci = voci.slice(0, meta).concat([{ tipo: 'intervallo' }], voci.slice(meta))
    }
    var visto = false
    voci.forEach(function (v) {
      if (v.tipo === 'intervallo') { if (visto) return; visto = true }
      elenco.appendChild(creaVoce(v))
    })
    rinumera()
  }

  function leggiVoci() {
    return Array.prototype.map.call(elenco.children, function (c) {
      if (c.dataset.tipo === 'intervallo') return { tipo: 'intervallo' }
      if (c.dataset.tipo === 'solo') return { tipo: 'solo', testo: c.querySelector('.testo-solo').value }
      return { tipo: 'brano', titolo: c.querySelector('.titolo').value, opera: c.querySelector('.opera').value, autore: c.querySelector('.autore').value }
    })
  }

  function vociIniziali() {
    var b = { tipo: 'brano' }
    return [b, b, b, b, { tipo: 'solo' }, b, { tipo: 'intervallo' }, b, b, { tipo: 'solo' }, b, b]
  }

  function datalist(id, voci) {
    var d = el('datalist')
    d.id = id
    voci.forEach(function (v) { var o = el('option'); o.value = v; d.appendChild(o) })
    document.body.appendChild(d)
  }

  function preparaListe() {
    var rep = window.GRAFICHE_REPERTORIO || []
    function unici(campo) { var v = {}; rep.forEach(function (r) { v[r[campo]] = 1 }); return Object.keys(v) }
    datalist('lista-titoli', unici('titolo'))
    datalist('lista-opere', unici('opera'))
    datalist('lista-autori', unici('autore'))
  }

  // ---------- modulo ----------
  // ---------- cantanti ----------
  // Quanti ne servono, ognuno con la sua voce, nell'ordine delle grafiche (Osaid, 2/12/2026: prima erano fissi, due).
  var RUOLI_CANTO = [['Soprano', 'Soprano'], ['Mezzo-soprano', 'Mezzosoprano'], ['Tenor', 'Tenore'], ['Baritone', 'Baritono'],
    ['Bass-baritone', 'Basso-baritono'], ['Bass', 'Basso'], ['Countertenor', 'Controtenore']]
  var RUOLO_PREDEFINITO = ['Soprano', 'Tenor', 'Baritone', 'Mezzo-soprano']
  var MAX_CANTANTI = 4

  // Un riquadro per cantante: in testa «Cantante 1» e «Togli», sotto la voce e il nome (il nome ha più spazio).
  function rigaCantante(c) {
    var r = el('div', 'cantante')
    var testa = el('div', 'cantante-testa')
    testa.appendChild(el('strong', 'cantante-numero'))
    var togli = el('button', 'togli togli-cantante', '✕ Togli')
    togli.type = 'button'
    togli.addEventListener('click', function () { r.remove(); aggiornaCantanti(); cambiato() })
    testa.appendChild(togli)
    r.appendChild(testa)
    var campi = el('div', 'cantante-campi')
    var w1 = el('div')
    var lab1 = el('label', null, 'Voce')
    var sel = el('select', 'cantante-ruolo')
    RUOLI_CANTO.forEach(function (x) { var o = el('option', null, x[1]); o.value = x[0]; sel.appendChild(o) })
    w1.appendChild(lab1)
    w1.appendChild(sel)
    var w2 = el('div')
    var lab2 = el('label', null, 'Nome e cognome')
    var nome = el('input', 'cantante-nome')
    nome.setAttribute('autocomplete', 'off')
    nome.value = c.nome || ''
    w2.appendChild(lab2)
    w2.appendChild(nome)
    campi.appendChild(w1)
    campi.appendChild(w2)
    r.appendChild(campi)
    $('cantanti').appendChild(r)
    sel.value = RUOLI_CANTO.some(function (x) { return x[0] === c.ruolo }) ? c.ruolo : RUOLO_PREDEFINITO[Math.min(3, $('cantanti').children.length - 1)]
    return r
  }

  // numeri, etichette collegate ai campi, «Togli» solo se ne resta piu di uno, niente «aggiungi» oltre il massimo
  function aggiornaCantanti() {
    var righe = $('cantanti').querySelectorAll('.cantante')
    righe.forEach(function (r, i) {
      var sel = r.querySelector('.cantante-ruolo'), nome = r.querySelector('.cantante-nome')
      var lab = r.querySelectorAll('label')
      sel.id = 'cantante-ruolo-' + (i + 1)
      nome.id = 'cantante-nome-' + (i + 1)
      lab[0].htmlFor = sel.id
      lab[1].htmlFor = nome.id
      r.querySelector('.cantante-numero').textContent = 'Cantante ' + (i + 1)
      var togli = r.querySelector('.togli-cantante')
      togli.hidden = righe.length < 2
      togli.setAttribute('aria-label', 'Togli il cantante ' + (i + 1))
    })
    $('nuovo-cantante').hidden = righe.length >= MAX_CANTANTI
  }

  function scriviCantanti(lista) {
    $('cantanti').textContent = ''
    lista.slice(0, MAX_CANTANTI).forEach(rigaCantante)
    aggiornaCantanti()
  }

  function leggiCantanti() {
    return Array.prototype.map.call($('cantanti').querySelectorAll('.cantante'), function (r) {
      return { ruolo: r.querySelector('.cantante-ruolo').value, nome: r.querySelector('.cantante-nome').value }
    })
  }

  // il nome della prima voce scritta (serve per salvare e per riconoscere una serata)
  function primoCantante(d) {
    var c = (d.cantanti || []).filter(function (x) { return String(x.nome || '').trim() })[0]
    return c ? String(c.nome).trim() : ''
  }

  function leggiForm() {
    return {
      orario: $('orario').value, quando: $('quando').value, cantanti: leggiCantanti(),
      pianista: $('pianista').value, nomi: 'sinistra', voci: leggiVoci(), colori: window.GRAFICHE_COLORI.tutte(),
    }
  }

  function scriviForm(d) {
    $('orario').value = d.orario || '20.30'
    scriviCantanti(Array.isArray(d.cantanti) && d.cantanti.length ? d.cantanti : [{ ruolo: 'Soprano', nome: '' }, { ruolo: 'Tenor', nome: '' }])
    $('pianista').value = d.pianista || ''
    $('quando').value = d.quando === 'Tomorrow' ? 'Tomorrow' : 'Tonight'
    scriviVoci(Array.isArray(d.voci) && d.voci.length ? d.voci : vociIniziali())
    window.GRAFICHE_COLORI.imposta(d.colori)
    if (pannelliPronti) aggiornaColori()
  }

  // Se la serata è domani (o più in là) il titolo diventa «Tomorrow», altrimenti «Tonight»; si può sempre cambiare a mano.
  function quandoDaData() {
    var data = $('data').value
    if (data) $('quando').value = data > oggiIso() ? 'Tomorrow' : 'Tonight'
  }

  // I brani senza titolo non si disegnano (restano nell'elenco per essere riempiti).
  function perDisegno(d) {
    return {
      orario: String(d.orario || '').trim(), quando: d.quando,
      cantanti: d.cantanti.map(function (c) { return { ruolo: c.ruolo, nome: String(c.nome || '').trim() } }).filter(function (c) { return c.nome }),
      pianista: String(d.pianista || '').trim(), nomi: d.nomi,
      voci: d.voci.filter(function (v) { return v.tipo !== 'brano' || String(v.titolo || '').trim() }),
    }
  }

  function campiMancanti(d) {
    var n = 0
    ;['orario', 'pianista'].forEach(function (k) { if (!String(d[k] || '').trim()) n++ })
    d.cantanti.forEach(function (c) { if (!String(c.nome || '').trim()) n++ })
    d.voci.forEach(function (v) { if (v.tipo === 'brano' && !String(v.titolo || '').trim()) n++ })
    return n
  }

  // ---------- anteprima ----------
  // L'anteprima si disegna al doppio di come si vede (il riquadro è largo al massimo ~720 px): così su schermi e
  // telefoni ad alta definizione il testo resta nitido, e anche sugli altri il rimpicciolimento del browser è più
  // pulito di quello del canvas. Oltre non serve: si disegnerebbero pixel che nessuno vede.
  function ANTEPRIMA(m) { return Math.min(1, 1520 / m.w) }

  function modelloDi(tab) { return window.GRAFICHE_MODELLI[tab.modello()] }
  function tabAttuale() { return TABS.filter(function (t) { return t.id === tabCorrente })[0] }

  function aggiornaTab() {
    var box = $('tab')
    box.textContent = ''
    TABS.forEach(function (t) {
      var b = el('button', null, t.nome)
      b.type = 'button'
      b.setAttribute('aria-pressed', t.id === tabCorrente)
      b.addEventListener('click', function () { tabCorrente = t.id; aggiornaTab(); aggiornaColori(); anteprima(0) })
      box.appendChild(b)
    })
  }

  // I due QR del ringraziamento (recensione e prossima serata) sono disegnati con l'inchiostro: se chi scarica sceglie
  // un fondo piu scuro vengono chiari su scuro, e molti telefoni non li leggono. L'avviso si vede sotto l'anteprima,
  // non solo dentro il riquadro dei colori, perche quello sta chiuso.
  function qrStorti() {
    var m = modelloDi(tabAttuale())
    if (!m || m.chiave !== 'ledwall-grazie') return false
    var c = window.GRAFICHE_COLORI.scelta(m.chiave, m.nativi)
    if (!c) return false
    return window.GRAFICHE_COLORI.luminosita(c.fondo) < window.GRAFICHE_COLORI.luminosita(c.scritte)
  }
  var AVVISO_QR = 'Attenzione: con il fondo scuro i due QR vengono chiari su scuro e molti telefoni non li leggono. Per questa grafica scegli un fondo chiaro.'

  function mostraControllo(g) {
    var c = $('controllo')
    if (!g) { c.textContent = ''; c.className = 'controllo'; return }
    if (qrStorti()) { c.className = 'controllo attenzione'; c.textContent = AVVISO_QR; return }
    var troppoPiccolo = g.minimo && g.scala < g.minimo
    if (g.problemi.length || troppoPiccolo) {
      c.className = 'controllo attenzione'
      c.textContent = troppoPiccolo
        ? 'Troppi brani o testi troppo lunghi: per farli entrare il testo diventerebbe troppo piccolo (' + Math.round(g.scala * 100) + '%). Togli qualcosa o accorcia.'
        : 'Attenzione: ' + g.problemi.join('; ') + '.'
    } else {
      c.className = 'controllo ok'
      c.textContent = 'Tutto il testo entra nella grafica.' + (g.scala < 1 ? ' Per farcelo stare è al ' + Math.round(g.scala * 100) + '% della dimensione standard (stessi font).' : '')
    }
  }

  function anteprima(ritardo) {
    clearTimeout(attesaAnteprima)
    attesaAnteprima = setTimeout(function () {
      var tab = tabAttuale()
      var m = modelloDi(tab)
      var mio = ++gettone
      $('caricamento').textContent = 'Preparo la grafica…'
      var d = perDisegno(leggiForm())
      var canvas = $('anteprima')
      var tmp = document.createElement('canvas')
      window.GRAFICHE_RENDER.disegna(tmp, m, d, { scala: ANTEPRIMA(m) }).then(function () {
        if (mio !== gettone) return
        canvas.width = tmp.width
        canvas.height = tmp.height
        canvas.getContext('2d').drawImage(tmp, 0, 0)
        canvas.setAttribute('aria-label', 'Anteprima: ' + tab.nome + '. ' + d.cantanti.map(function (c) { return c.ruolo + ' ' + c.nome }).join(', ') + ', pianoforte ' + d.pianista + '.')
        $('caricamento').textContent = ''
        mostraControllo(tmp.grafiche)
      }).catch(function () {
        if (mio === gettone) $('caricamento').textContent = 'Non riesco a preparare la grafica. Riprova.'
      })
    }, ritardo)
  }

  // ---------- barra in alto: quale serata e a che punto è ----------
  function giornoLeggibile(iso) { return iso.split('-').reverse().join('/') }
  function giornoLungo(iso) { return new Date(iso + 'T12:00:00').toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' }) }
  function ora(t) { return new Date(t).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }) }

  function aggiornaBarra() {
    var d = dataAperta || $('data').value
    var b = $('barra-giorno')
    b.textContent = d ? giornoLungo(d) : 'Scegli il giorno'
    b.title = d ? 'Stai guardando la serata di ' + giornoLungo(d) : ''
    var s = $('barra-stato')
    if (caricando) { s.className = 'chip'; s.textContent = 'Apro…' }
    else if (statoSerata === 'confermata') { s.className = 'chip ok'; s.textContent = '✓ Confermata' }
    else if (esisteNelDb) { s.className = 'chip attesa'; s.textContent = 'Da confermare' }
    else { s.className = 'chip'; s.textContent = 'Non ancora salvata' }
  }

  // ---------- conferma ----------
  function mostraConferma(stato, quando, chi) {
    statoSerata = stato
    var box = $('conferma-stato')
    var b = $('conferma')
    if (stato === 'confermata') {
      var q = quando ? new Date(quando) : null
      box.hidden = false
      box.className = 'controllo ok'
      box.textContent = 'Confermata' + (q ? ' il ' + q.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' }) + ' alle ' + ora(q) : '') +
        (chi ? ' da ' + chi : '') + '. Il teatro è stato avvisato. Se cambi qualcosa, va confermata di nuovo.'
      b.textContent = 'Confermata ✓'
      b.disabled = true
    } else {
      box.hidden = true
      b.textContent = 'Conferma: è tutto pronto'
      b.disabled = false
    }
    aggiornaBarra()
  }

  // Prima di confermare si controllano tutte le grafiche (in piccolo): se qualcosa non entra o manca, non si conferma.
  function verificaTutte() {
    var d = perDisegno(leggiForm())
    var problemi = []
    return TABS.reduce(function (p, t) {
      return p.then(function () {
        var c = document.createElement('canvas')
        return window.GRAFICHE_RENDER.disegna(c, modelloDi(t), d, { scala: 0.05 }).then(function () {
          var g = c.grafiche
          if (g.problemi.length || g.scala < g.minimo) problemi.push(t.nome)
        })
      })
    }, Promise.resolve()).then(function () { return problemi })
  }

  function conferma() {
    var mancano = campiMancanti(leggiForm())
    if (mancano) { messaggio('Mancano ancora ' + mancano + ' campi (cantanti, pianista, orario o titoli dei brani). Completali, poi conferma.', 'attenzione'); return }
    if (!$('chisei').value.trim()) { messaggio('Scrivi il tuo nome nel campo sopra il tasto «Conferma», così il teatro sa chi ha confermato.', 'attenzione'); $('chisei').focus(); return }
    $('conferma').disabled = true
    messaggio('Controllo le grafiche e confermo…')
    verificaTutte().then(function (problemi) {
      if (problemi.length) throw new Error('non entra:' + problemi.join(', '))
      return salva(true)
    }).then(function (ok) {
      if (!ok) throw new Error('salvataggio')
      return chiamata('grafiche_conferma', { chiave: chiave, la_data: dataAperta, chi: $('chisei').value })
    }).then(function (r) {
      mostraConferma('confermata', r.confermata_il, $('chisei').value)
      aggiornaElenco()
      messaggio('Fatto: serata del ' + giornoLeggibile(dataAperta) + ' confermata. Il teatro è stato avvisato.', 'ok')
    }).catch(function (e) {
      $('conferma').disabled = false
      var t = e && e.message ? e.message : ''
      messaggio(t.indexOf('non entra:') === 0 ? 'Non confermo: in queste grafiche il testo non entra (' + t.slice(10) + '). Accorcia o togli qualcosa.'
        : 'Non sono riuscito a confermare. Controlla la connessione e riprova.', 'attenzione')
    })
  }

  function inviaNotaPagina() {
    var m = $('nota-msg')
    var mostra = function (testo, tipo) { m.hidden = !testo; m.textContent = testo || ''; m.className = 'msg' + (tipo ? ' ' + tipo : '') }
    var testo = ($('nota-pagina').value || '').trim()
    if (!testo) { mostra('Scrivi prima la nota.', 'attenzione'); $('nota-pagina').focus(); return }
    $('nota-invia').disabled = true
    chiamata('grafiche_nota', { chiave: chiave, testo: testo, chi: $('chisei').value || null }).then(function () {
      $('nota-pagina').value = ''
      mostra('Inviata: arriva a Osaid.', 'ok')
    }).catch(function () {
      mostra('Non sono riuscito a inviarla. Controlla la connessione e riprova.', 'attenzione')
    }).then(function () { $('nota-invia').disabled = false })
  }

  // ---------- messaggi, bozza, salvataggio ----------
  // L'avviso compare in basso, sopra la pagina, dovunque uno sia arrivato (prima stava sotto l'anteprima e dal telefono
  // non si vedeva). Quelli verdi spariscono da soli; gli altri restano finché non si chiudono con ✕.
  var attesaMessaggio = null
  function messaggio(testo, tipo) {
    var m = $('msg')
    clearTimeout(attesaMessaggio)
    m.hidden = !testo
    $('msg-testo').textContent = testo || ''
    m.className = 'msg' + (tipo ? ' ' + tipo : '')
    if (testo && tipo === 'ok') attesaMessaggio = setTimeout(function () { m.hidden = true }, 8000)
  }

  function bozzaLocale(scrivi) {
    if (soloScarica) return null
    try {
      if (scrivi) localStorage.setItem(BOZZA, JSON.stringify({ data: $('data').value, dati: leggiForm(), chi: $('chisei').value }))
      else return JSON.parse(localStorage.getItem(BOZZA) || 'null')
    } catch (e) { return null }
    return null
  }

  // Salva la serata che si vede (dataAperta: anche se nel campo «Giorno» si sta già scegliendo un altro giorno).
  function salva(silenzioso) {
    var d = leggiForm()
    var data = dataAperta
    if (caricando || soloScarica) return Promise.resolve(false)
    if (!data || !primoCantante(d)) {
      if (!silenzioso) messaggio('Per salvare serve almeno il nome di un cantante.', 'attenzione')
      return Promise.resolve(false)
    }
    return chiamata('grafiche_salva', { chiave: chiave, la_data: data, i_dati: d, chi: $('chisei').value || null }).then(function (r) {
      if (data !== dataAperta) return true
      var nuova = !esisteNelDb
      esisteNelDb = true
      salvataAlle = new Date().toISOString()
      if (r && r.stato === 'bozza' && statoSerata === 'confermata') mostraConferma('bozza')
      aggiornaBarra()
      $('stato-serata').className = 'stato'
      $('stato-serata').textContent = 'Salvata alle ' + ora(salvataAlle) + '.'
      // l'elenco delle serate segue: una serata nuova compare, nomi e stato si aggiornano
      var voce = salvate.filter(function (s) { return s.data === data })[0]
      if (nuova || !voce) aggiornaElenco()
      else if (voce.cantanti !== nomiCantanti(d) || voce.stato !== statoSerata) { voce.cantanti = nomiCantanti(d); voce.stato = statoSerata; disegnaSalvate() }
      if (!silenzioso) messaggio('Serata salvata.', 'ok')
      ultimoSalvato = JSON.stringify(d)
      return true
    }).catch(function () {
      if (!silenzioso) messaggio('Non sono riuscito a salvare. Controlla la connessione e riprova.', 'attenzione')
      return false
    })
  }

  function programmaSalvataggio() {
    clearTimeout(attesaSalva)
    attesaSalva = setTimeout(function () {
      if (JSON.stringify(leggiForm()) !== ultimoSalvato) salva(true)
    }, 4000)
  }

  // Prima di lasciare una serata (per aprirne o copiarne un'altra) si salva quello che non era ancora salvato.
  function salvaInSospeso() {
    clearTimeout(attesaSalva)
    return JSON.stringify(leggiForm()) !== ultimoSalvato ? salva(true) : Promise.resolve(true)
  }

  function cambiato() {
    bozzaLocale(true)
    anteprima(600)
    programmaSalvataggio()
  }

  // ---------- scarico (con controlli: niente file se qualcosa non entra) ----------
  function scarica(tab) {
    var m = modelloDi(tab)
    var d = perDisegno(leggiForm())
    var canvas = document.createElement('canvas')
    return window.GRAFICHE_RENDER.disegna(canvas, m, d, { scala: 1 }).then(function () {
      var g = canvas.grafiche
      if (g.problemi.length || g.scala < g.minimo) throw new Error('non entra')
      return new Promise(function (ok, ko) {
        canvas.toBlob(function (blob) {
          if (!blob) { ko(new Error('troppo grande')); return }
          ok({ blob: blob, nome: 'serata-' + ($('data').value || oggiIso()) + '-' + tab.file + '.png' })
        }, 'image/png')
      })
    })
  }

  function scaricaLista(lista) {
    var mancano = campiMancanti(leggiForm())
    if (mancano) {
      messaggio('Mancano ancora ' + mancano + ' campi (artisti, orario o titoli dei brani): le grafiche verrebbero con dei vuoti. Completali, poi scarica.', 'attenzione')
      return
    }
    $('scarica').disabled = $('scarica-questa').disabled = true
    messaggio('Preparo ' + (lista.length === 1 ? 'la grafica' : lista.length + ' grafiche') + ' in alta qualità… ci vuole un po’.')
    var errori = []
    lista.reduce(function (p, t) {
      return p.then(function () { return scarica(t) }).then(function (f) { mostraPronto(f.blob, f.nome) }).catch(function (e) { errori.push(t.nome + (e && e.message === 'non entra' ? ' (il testo non entra: accorcia o togli brani)' : '')) })
    }, Promise.resolve()).then(function () {
      $('scarica').disabled = $('scarica-questa').disabled = false
      if (errori.length) messaggio('Non scaricate: ' + errori.join('; ') + '. Sul telefono le più grandi (il ledwall) possono non riuscire: aprile dal computer del teatro.', 'attenzione')
      else messaggio('Pronte: nel riquadro «Scarica» tocca ogni pulsante «Salva» per tenere il file.', 'ok')
      salva(true)
    })
  }

  // ---------- video (MP4) ----------
  // Il file pronto resta come pulsante da toccare: il browser lo salva solo se a chiederlo è un tocco vero (dopo un minuto di lavoro
  // un salvataggio «automatico» viene bloccato in silenzio).
  var pronti = {}
  function mostraPronto(blob, nome, contenitore) {
    if (pronti[nome]) { URL.revokeObjectURL(pronti[nome].url); pronti[nome].a.remove() }
    var url = URL.createObjectURL(blob)
    var mb = Math.max(1, Math.round(blob.size / 1048576))
    var a = el('a', 'btn primario', 'Salva ' + nome + ' (' + mb + ' MB)')
    a.href = url
    a.download = nome
    ;(contenitore || $('pronti')).appendChild(a)
    pronti[nome] = { url: url, a: a }
  }

  function scaricaVideo(tab, avanza) {
    var m = modelloDi(tab)
    var d = perDisegno(leggiForm())
    var prova = document.createElement('canvas')
    // Prima si controlla (in piccolo) che tutto il testo entri: se no, niente video.
    return window.GRAFICHE_RENDER.disegna(prova, m, d, { scala: 0.05 }).then(function () {
      var g = prova.grafiche
      if (g.problemi.length || g.scala < g.minimo) throw new Error('non entra')
      return window.GRAFICHE_VIDEO.creaVideo(m, d, { onProgresso: avanza })
    }).then(function (blob) { mostraPronto(blob, 'serata-' + ($('data').value || oggiIso()) + '-' + tab.file + '.mp4') })
  }

  function scaricaVideoLista(lista) {
    var conVideo = lista.filter(function (t) { return modelloDi(t).video })
    if (!conVideo.length) { messaggio('Per questa grafica c’è solo l’immagine PNG (il video c’è per gli schermi esterni).', 'attenzione'); return }
    if (!window.GRAFICHE_VIDEO.supportato()) { messaggio('Questo browser non sa preparare i video: usa Chrome o Edge dal computer. Le immagini PNG vanno bene ovunque.', 'attenzione'); return }
    var mancano = campiMancanti(leggiForm())
    if (mancano) { messaggio('Mancano ancora ' + mancano + ' campi (artisti, orario o titoli dei brani). Completali, poi scarica.', 'attenzione'); return }
    var barra = $('avanzamento')
    barra.hidden = false
    barra.value = 0
    $('video-tutti').disabled = $('video-questo').disabled = true
    var errori = []
    conVideo.reduce(function (p, t, i) {
      return p.then(function () {
        messaggio('Preparo il video «' + t.nome + '» (' + (i + 1) + ' di ' + conVideo.length + ')… tieni aperta la pagina.')
        return scaricaVideo(t, function (f) { barra.value = f })
      }).catch(function (e) {
        errori.push(t.nome + (e && e.message === 'non entra' ? ' (il testo non entra: accorcia o togli brani)' : e && e.message ? ' (' + e.message + ')' : ''))
      })
    }, Promise.resolve()).then(function () {
      barra.hidden = true
      $('video-tutti').disabled = $('video-questo').disabled = false
      if (errori.length) messaggio('Video non riusciti: ' + errori.join('; ') + '.', 'attenzione')
      else messaggio('Pronti: nel riquadro «Scarica» tocca ogni pulsante «Salva» per tenere il video.', 'ok')
      salva(true)
    })
  }

  // ---------- completamento dal repertorio ----------
  function completaDalRepertorio(e) {
    var t = e.target
    if (!t.classList || !t.classList.contains('titolo')) return
    var voce = (window.GRAFICHE_REPERTORIO || []).filter(function (r) { return r.titolo.toLowerCase() === t.value.trim().toLowerCase() })[0]
    if (!voce) return
    var scheda = t.closest('.voce')
    var opera = scheda.querySelector('.opera')
    var autore = scheda.querySelector('.autore')
    if (!opera.value.trim()) opera.value = voce.opera
    if (!autore.value.trim()) autore.value = voce.autore
    t.value = voce.titolo
  }

  function compila() {
    var testo = $('incolla').value
    var voci = T.leggiProgramma(testo)
    var brani = voci.filter(function (v) { return v.tipo === 'brano' }).length
    if (!brani) { messaggio('Non ho trovato brani in quel testo. Incolla il programma così come è arrivato.', 'attenzione'); return }
    voci.forEach(function (v) { if (v.tipo === 'brano') v.autore = T.autore(v.autore) })
    scriviVoci(voci)
    $('incolla-box').open = false
    messaggio('Programma compilato: ' + brani + ' brani. Controlla l’elenco e sposta quello che serve.', 'ok')
    cambiato()
  }

  // ---------- serate già fatte: apri, oppure copia su un altro giorno ----------
  // L'elenco (grafiche_elenco: le ultime 40, con i nomi dei cantanti) mostra le prime cinque e il resto a richiesta. Ogni
  // serata ha «Apri» e «Copia su un altro giorno» (Osaid, 2/12/2026: la copia stava in un riquadro chiuso e non si trovava).
  var salvate = []
  var tutteLeSerate = false
  var copiaDa = null
  var VISIBILI = 5

  function nomiCantanti(d) {
    return ((d && d.cantanti) || []).map(function (c) { return String(c.nome || '').trim() }).filter(Boolean).join(', ')
  }

  function aggiornaElenco() {
    return chiamata('grafiche_elenco', { chiave: chiave }).then(function (lista) { salvate = lista || []; disegnaSalvate() }).catch(function () {})
  }

  function disegnaSalvate() {
    var ul = $('salvate')
    ul.textContent = ''
    var vis = tutteLeSerate ? salvate : salvate.slice(0, VISIBILI)
    // la serata aperta resta sempre in vista, anche se è più vecchia delle prime cinque
    if (!tutteLeSerate && !vis.some(function (s) { return s.data === dataAperta })) {
      var aperta = salvate.filter(function (s) { return s.data === dataAperta })[0]
      if (aperta) vis = vis.concat([aperta])
    }
    vis.forEach(function (s) { ul.appendChild(rigaSalvata(s)) })
    $('salvate-vuoto').hidden = salvate.length > 0
    var altre = $('salvate-altre')
    altre.hidden = salvate.length <= VISIBILI
    altre.textContent = tutteLeSerate ? 'Mostra solo le ultime' : 'Mostra tutte le serate (' + salvate.length + ')'
  }

  function rigaSalvata(s) {
    var aperta = s.data === dataAperta
    var li = el('li', 'salvata' + (aperta ? ' aperta' : ''))
    var testa = el('div', 'salvata-testa')
    testa.appendChild(el('span', 'salvata-giorno', giornoLungo(s.data)))
    testa.appendChild(el('span', 'chip ' + (s.stato === 'confermata' ? 'ok' : 'attesa'), s.stato === 'confermata' ? '✓ Confermata' : 'Da confermare'))
    li.appendChild(testa)
    li.appendChild(el('div', 'salvata-chi', String(s.cantanti || '').trim() || 'Cantanti non ancora scritti'))
    var az = el('div', 'salvata-azioni')
    if (aperta) az.appendChild(el('span', 'qui', 'È quella aperta qui sotto'))
    else az.appendChild(bottone('Apri', 'Apri la serata di ' + giornoLungo(s.data), function () { apri(s.data, true) }))
    var copia = bottone('Copia su un altro giorno', 'Copia la serata di ' + giornoLungo(s.data) + ' su un altro giorno', function () {
      copiaDa = copiaDa === s.data ? null : s.data
      disegnaSalvate()
    }, copiaDa === s.data ? '' : 'primario')
    copia.setAttribute('aria-expanded', copiaDa === s.data ? 'true' : 'false')
    az.appendChild(copia)
    li.appendChild(az)
    if (copiaDa === s.data) li.appendChild(formCopia(s))
    return li
  }

  function formCopia(s) {
    var f = el('div', 'copia-form')
    var lab = el('label', null, 'Su quale giorno la copio?')
    lab.htmlFor = 'copia-verso'
    var inp = el('input')
    inp.type = 'date'
    inp.id = 'copia-verso'
    inp.min = oggiIso()
    // se si sta preparando un giorno nuovo, la copia va quasi sempre lì
    if (dataAperta && dataAperta !== s.data && !esisteNelDb && dataAperta >= oggiIso()) inp.value = dataAperta
    f.appendChild(lab)
    f.appendChild(inp)
    f.appendChild(el('p', 'nota', 'Passano cantanti, programma e colori. Poi la copia si apre qui sotto: controllala e confermala.'))
    var az = el('div', 'azioni')
    var vai = bottone('Copia la serata', 'Copia la serata di ' + giornoLungo(s.data) + ' sul giorno scelto', function () { copiaSerata(s.data, inp.value, vai) }, 'primario')
    az.appendChild(vai)
    az.appendChild(bottone('Annulla', 'Annulla la copia', function () { copiaDa = null; disegnaSalvate() }))
    f.appendChild(az)
    return f
  }

  // Copia cantanti, programma e colori della serata «da» sul giorno «a». Se lì c'è già una serata scritta si chiede
  // prima, a chiare lettere (una serata confermata è stata sostituita per sbaglio la sera del 2/12/2026). Mai su un giorno
  // passato. La copia parte da confermare, come ogni serata, e si apre da sola.
  function copiaSerata(da, a, btn) {
    if (caricando) return
    if (!a) { messaggio('Scegli prima il giorno su cui copiare la serata.', 'attenzione'); return }
    if (a < oggiIso()) { messaggio('Quel giorno è già passato: scegli oggi o un giorno che deve ancora venire.', 'attenzione'); return }
    if (a === da) { messaggio('È lo stesso giorno della serata da copiare: scegline un altro.', 'attenzione'); return }
    btn.disabled = true
    var fonte
    salvaInSospeso().then(function () {
      if (da === dataAperta) return leggiForm()
      return chiamata('grafiche_leggi', { chiave: chiave, la_data: da }).then(function (r) { return r ? r.dati : null })
    }).then(function (d) {
      if (!d || !primoCantante(d)) throw new Error('vuota')
      fonte = d
      return chiamata('grafiche_leggi', { chiave: chiave, la_data: a })
    }).then(function (esistente) {
      var scritta = esistente && (primoCantante(esistente.dati || {}) ||
        ((esistente.dati && esistente.dati.voci) || []).some(function (v) { return v.tipo === 'brano' && String(v.titolo || '').trim() }))
      if (scritta) {
        var nomi = nomiCantanti(esistente.dati)
        var testo = esistente.stato === 'confermata'
          ? 'ATTENZIONE: ' + giornoLungo(a) + ' c’è già una serata CONFERMATA' + (nomi ? ' (' + nomi + ')' : '') + '.\n\nSe continui viene cancellata e al suo posto va la copia di ' + giornoLungo(da) + ', da confermare di nuovo.\n\nVuoi davvero sostituirla?'
          : giornoLungo(a) + ' c’è già una serata, non ancora confermata' + (nomi ? ' (' + nomi + ')' : '') + '.\n\nSe continui, al suo posto va la copia di ' + giornoLungo(da) + '.\n\nVuoi sostituirla?'
        if (!window.confirm(testo)) return false
      }
      var copia = JSON.parse(JSON.stringify(fonte))
      copia.quando = a > oggiIso() ? 'Tomorrow' : 'Tonight'
      return chiamata('grafiche_salva', { chiave: chiave, la_data: a, i_dati: copia, chi: $('chisei').value || null })
        // anche i colori: se il giorno aveva già una serata, grafiche_salva lascerebbe i suoi
        .then(function () { return chiamata('grafiche_colori', { chiave: chiave, la_data: a, i_colori: copia.colori || {} }) })
        .then(function () { return true })
    }).then(function (fatto) {
      if (!fatto) return
      copiaDa = null
      $('data').value = a
      return dataCambiata().then(function () {
        locAggiornaCampo(); locPianifica()
        aggiornaElenco()
        $('h-serata').scrollIntoView({ behavior: 'smooth', block: 'start' })
        messaggio('Fatto: la serata di ' + giornoLungo(da) + ' è copiata su ' + giornoLungo(a) + ', che ora vedi qui. Controllala e premi «Conferma» in fondo.', 'ok')
      })
    }).catch(function (e) {
      messaggio(e && e.message === 'vuota' ? 'La serata da copiare non ha ancora i cantanti: scegline un’altra.'
        : 'Non sono riuscito a copiare la serata. Controlla la connessione e riprova.', 'attenzione')
    }).then(function () { btn.disabled = false })
  }

  function testoSalvata(r) {
    var q = new Date(r.aggiornato_il)
    return 'Salvata' + (r.autore ? ' da ' + String(r.autore).trim() : '') + ' il ' + q.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' }) + ' alle ' + ora(q) + '.'
  }

  // Apre la serata di un giorno, dopo aver salvato quello che non era ancora salvato della serata che si lascia.
  function apri(data, scorri) {
    if (!data) return Promise.resolve()
    return salvaInSospeso().then(function () {
      $('data').value = data
      return dataCambiata()
    }).then(function () {
      locAggiornaCampo(); locPianifica()
      if (scorri) $('h-serata').scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  function dataCambiata() {
    var data = $('data').value
    if (!data) return Promise.resolve()
    if (dataAperta && dataAperta !== data) partenzaDa = dataAperta
    dataAperta = data
    copiaDa = null
    caricando = true
    aggiornaBarra()
    return chiamata('grafiche_leggi', { chiave: chiave, la_data: data }).then(function (r) {
      caricando = false
      var st = $('stato-serata')
      if (!r) {
        esisteNelDb = false
        salvataAlle = null
        if (soloScarica) { testoSoloScarica(null); aggiornaQuandoBox() }
        mostraConferma('bozza')
        quandoDaData()
        // Giorno nuovo: restano cantanti e programma che si vedevano, ma non si salva niente finché non si cambia
        // qualcosa (prima si salvava subito, e guardando un giorno nascevano serate mai volute).
        ultimoSalvato = JSON.stringify(leggiForm())
        st.className = 'stato nuova'
        st.textContent = partenzaDa
          ? 'Giorno nuovo. Per partire ho lasciato cantanti e programma del ' + giornoLeggibile(partenzaDa) + ': cambia quello che serve, oppure copia qui una serata dall’elenco qui sotto.'
          : 'Giorno nuovo: scrivi cantanti e programma, oppure copia qui una serata dall’elenco qui sotto.'
        bozzaLocale(true)
      } else {
        esisteNelDb = true
        salvataAlle = r.aggiornato_il
        scriviForm(r.dati)
        ultimoSalvato = JSON.stringify(leggiForm())
        mostraConferma(r.stato, r.confermata_il, r.confermata_da)
        if (soloScarica) testoSoloScarica(r)
        aggiornaQuandoBox()
        st.className = 'stato'
        st.textContent = testoSalvata(r)
      }
      aggiornaBarra()
      disegnaSalvate()
      anteprima(0)
    }).catch(function () {
      caricando = false
      aggiornaBarra()
      messaggio('Non riesco ad aprire la serata. Controlla la connessione e riprova.', 'attenzione')
    })
  }

  // ---------- locandine con foto ----------
  // Template orizzontali di Almagreal (monitor interni del teatro): data e ora a sinistra e un riquadro per la foto a destra.
  // Le foto si scelgono dalla raccolta del teatro (grafiche/foto/, elenco in elenco.js); niente caricamento dal dispositivo.
  var LOCANDINE = [
    { id: 'voci', nome: 'Voci d’Italia', modello: 'locandina-voci', file: 'locandina-voci' },
    { id: 'btc', nome: 'Florence · Behind the Curtain', modello: 'locandina-btc', file: 'locandina-behind-the-curtain' },
  ]
  var MESI = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  var locCorrente = 'voci'
  var locFoto = {}
  var locTesto = {}
  var locQuadro = false
  var locGettone = 0
  var locTrascina = null
  var locFiltro = 'voci'
  var CATEGORIE = [['tutte', 'Tutte'], ['voci', 'Voci d’Italia'], ['btc', 'Behind the Curtain'], ['teatro', 'Il teatro']]

  function locAttuale() { return LOCANDINE.filter(function (l) { return l.id === locCorrente })[0] }

  function ordinale(n) {
    if (n % 100 >= 11 && n % 100 <= 13) return 'th'
    return n % 10 === 1 ? 'st' : n % 10 === 2 ? 'nd' : n % 10 === 3 ? 'rd' : 'th'
  }

  // «November 6th - 8:30pm» dal giorno e dall’orario della serata (per Behind the Curtain: gli orari di tutti i giorni, dalle 10 alle 15).
  function locTestoPredefinito(id) {
    var data = $('data').value
    if (!data) return ''
    var p = data.split('-')
    var g = parseInt(p[2], 10)
    var base = MESI[parseInt(p[1], 10) - 1] + ' ' + g + ordinale(g) + ' - '
    if (id === 'btc') return base + '10:00am - 3:00pm'
    var o = String($('orario').value || '').replace(',', '.').split('.')
    var h = parseInt(o[0], 10)
    if (isNaN(h)) return base.slice(0, -3)
    var mm = String(o[1] || '00').padStart(2, '0').slice(0, 2)
    return base + (h % 12 === 0 ? 12 : h % 12) + ':' + mm + (h >= 12 ? 'pm' : 'am')
  }

  function locTestoDi(id) { return locTesto[id] != null ? locTesto[id] : locTestoPredefinito(id) }

  function locAggiornaCampo() {
    var l = locAttuale()
    $('loc-testo').value = locTestoDi(l.id)
    var f = locFoto[l.id]
    $('loc-zoom').value = f ? f.zoom : 1
  }

  function locMsg(testo, tipo) {
    var m = $('loc-msg')
    m.hidden = !testo
    m.textContent = testo || ''
    m.className = 'msg' + (tipo ? ' ' + tipo : '')
  }

  function locDati() { return { testoData: locTestoDi(locCorrente), foto: [locFoto[locCorrente] || null] } }

  function locDisegna() {
    var l = locAttuale()
    var m = window.GRAFICHE_MODELLI[l.modello]
    var mio = ++locGettone
    var tmp = document.createElement('canvas')
    window.GRAFICHE_RENDER.disegna(tmp, m, locDati(), { scala: ANTEPRIMA(m) }).then(function () {
      if (mio !== locGettone) return
      var c = $('loc-anteprima')
      c.width = tmp.width
      c.height = tmp.height
      c.getContext('2d').drawImage(tmp, 0, 0)
      c.setAttribute('aria-label', 'Anteprima della locandina ' + l.nome + ': ' + locTestoDi(l.id))
    }).catch(function () { locMsg('Non riesco a preparare la locandina. Riprova.', 'attenzione') })
  }

  // Ridisegna al massimo una volta per fotogramma (trascinando la foto si chiama di continuo).
  function locPianifica() {
    if (locQuadro) return
    locQuadro = true
    requestAnimationFrame(function () { locQuadro = false; locDisegna() })
  }

  function locAggiornaTab() {
    var box = $('tab-loc')
    box.textContent = ''
    LOCANDINE.forEach(function (l) {
      var b = el('button', null, l.nome)
      b.type = 'button'
      b.setAttribute('aria-pressed', l.id === locCorrente)
      b.addEventListener('click', function () {
        locCorrente = l.id
        locFiltro = l.id === 'btc' ? 'btc' : 'voci'
        locMsg('')
        locAggiornaTab()
        locAggiornaCampo()
        locRaccolta()
        locDisegna()
        aggiornaColori()
      })
      box.appendChild(b)
    })
  }

  function locRaccolta() {
    var filtri = $('loc-filtri')
    filtri.textContent = ''
    CATEGORIE.forEach(function (c) {
      var b = el('button', null, c[1])
      b.type = 'button'
      b.setAttribute('aria-pressed', c[0] === locFiltro)
      b.addEventListener('click', function () { locFiltro = c[0]; locRaccolta() })
      filtri.appendChild(b)
    })
    var griglia = $('loc-raccolta')
    griglia.textContent = ''
    var scelta = locFoto[locCorrente] && locFoto[locCorrente].fotoId
    ;(window.GRAFICHE_FOTO || []).filter(function (f) { return locFiltro === 'tutte' || f.cat === locFiltro }).forEach(function (f) {
      var b = el('button')
      b.type = 'button'
      b.setAttribute('aria-pressed', f.id === scelta)
      b.setAttribute('aria-label', f.nome)
      var im = el('img')
      im.src = 'grafiche/foto/mini/' + f.id + '.jpg'
      im.alt = f.nome
      im.loading = 'lazy'
      b.appendChild(im)
      b.addEventListener('click', function () { locScegliFoto(f) })
      griglia.appendChild(b)
    })
  }

  function locScegliFoto(f) {
    locMsg('Carico la foto…')
    var im = new Image()
    im.onload = function () {
      locFoto[locCorrente] = { img: im, fotoId: f.id, zoom: 1, cx: 0.5, cy: 0.5 }
      $('loc-zoom').value = 1
      locMsg('Foto scelta: ' + f.nome + '. Trascinala nell’anteprima per spostarla, o usa «Ingrandimento».', 'ok')
      locRaccolta()
      locDisegna()
    }
    im.onerror = function () { locMsg('Non riesco a caricare questa foto. Riprova o scegline un’altra.', 'attenzione') }
    im.src = 'grafiche/foto/' + f.id + '.jpg'
  }

  function locScarica() {
    var l = locAttuale()
    if (!locFoto[l.id]) { locMsg('Scegli prima una foto dalla raccolta: senza, nel riquadro resterebbe il segnaposto grigio.', 'attenzione'); return }
    if (!locTestoDi(l.id).trim()) { locMsg('Scrivi la data e l’ora da mettere sulla locandina.', 'attenzione'); return }
    $('loc-scarica').disabled = true
    locMsg('Preparo la locandina in alta qualità…')
    var canvas = document.createElement('canvas')
    window.GRAFICHE_RENDER.disegna(canvas, window.GRAFICHE_MODELLI[l.modello], locDati(), { scala: 1 }).then(function () {
      return new Promise(function (ok, ko) {
        canvas.toBlob(function (blob) { if (blob) ok(blob); else ko(new Error('troppo grande')) }, 'image/png')
      })
    }).then(function (blob) {
      mostraPronto(blob, l.file + '-' + ($('data').value || oggiIso()) + '.png', $('loc-pronti'))
      locMsg('Pronta: tocca il pulsante qui sotto per salvare il file.', 'ok')
    }).catch(function () {
      locMsg('Non sono riuscito a preparare la locandina. Riprova con una foto più piccola.', 'attenzione')
    }).then(function () { $('loc-scarica').disabled = false })
  }

  function locPronte() {
    var c = $('loc-anteprima')
    c.addEventListener('pointerdown', function (e) {
      var f = locFoto[locCorrente]
      if (!f) return
      var m = window.GRAFICHE_MODELLI[locAttuale().modello]
      var r = c.getBoundingClientRect()
      var k = m.w / r.width
      var mx = (e.clientX - r.left) * k
      var my = (e.clientY - r.top) * k
      var s = m.foto[0]
      if (mx < s.x || mx > s.x + s.w || my < s.y || my > s.y + s.h) return
      locTrascina = { x: e.clientX, y: e.clientY, cx: f.cx, cy: f.cy, k: k }
      try { c.setPointerCapture(e.pointerId) } catch (x) {}
      c.style.cursor = 'grabbing'
      e.preventDefault()
    })
    c.addEventListener('pointermove', function (e) {
      if (!locTrascina) return
      var f = locFoto[locCorrente]
      var m = window.GRAFICHE_MODELLI[locAttuale().modello]
      var rc = window.GRAFICHE_RENDER.rettangoloFoto(m.foto[0], f)
      var dx = (e.clientX - locTrascina.x) * locTrascina.k
      var dy = (e.clientY - locTrascina.y) * locTrascina.k
      f.cx = Math.min(1, Math.max(0, locTrascina.cx - dx / (rc.sc * rc.iw)))
      f.cy = Math.min(1, Math.max(0, locTrascina.cy - dy / (rc.sc * rc.ih)))
      locPianifica()
    })
    function fine() { locTrascina = null; c.style.cursor = '' }
    c.addEventListener('pointerup', fine)
    c.addEventListener('pointercancel', fine)
    $('loc-zoom').addEventListener('input', function (e) {
      var f = locFoto[locCorrente]
      if (!f) return
      f.zoom = parseFloat(e.target.value)
      locPianifica()
    })
    $('loc-testo').addEventListener('input', function (e) { locTesto[locCorrente] = e.target.value; locPianifica() })
    $('loc-ricalcola').addEventListener('click', function () { delete locTesto[locCorrente]; locAggiornaCampo(); locDisegna() })
    $('loc-scarica').addEventListener('click', locScarica)
    locAggiornaTab()
    locAggiornaCampo()
    locRaccolta()
  }

  function testoSoloScarica(r) {
    var box = $('solo-scarica-testo')
    var giorno = new Date(dataDaLink + 'T12:00:00').toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })
    box.hidden = false
    if (!r) { box.className = 'controllo attenzione'; box.textContent = 'La serata di ' + giorno + ' non è ancora stata scritta.'; return }
    var q = r.confermata_il ? new Date(r.confermata_il) : null
    box.className = 'controllo ' + (r.stato === 'confermata' ? 'ok' : 'attenzione')
    box.textContent = 'Serata di ' + giorno + ' — ' + (r.stato === 'confermata'
      ? 'confermata' + (r.confermata_da ? ' da ' + r.confermata_da : '') + (q ? ' il ' + q.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' }) + ' alle ' + q.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }) : '') + '.'
      : 'non ancora confermata: queste sono le grafiche dell’ultima versione salvata.') + ' Qui si scarica: l’unica cosa che puoi cambiare è il titolo TONIGHT o TOMORROW.'
  }

  // ---------- titolo TONIGHT / TOMORROW (anche nella vista «solo scarica») ----------
  // Cristiano prepara la serata il giorno prima e sceglie «Tomorrow»; al teatro, la sera stessa, serve «Tonight»
  // (Osaid, 17/11/2026). Qui si cambia in un tocco: la serata resta confermata, cambia solo la scritta sulle grafiche.
  function aggiornaQuandoBox() {
    if (!soloScarica) return
    var q = $('quando').value === 'Tomorrow' ? 'Tomorrow' : 'Tonight'
    var box = $('quando-box')
    box.hidden = false
    $('quando-tonight').setAttribute('aria-pressed', q === 'Tonight')
    $('quando-tomorrow').setAttribute('aria-pressed', q === 'Tomorrow')
    var avviso = $('quando-stato')
    var data = $('data').value
    var oggi = oggiIso()
    var storto = data === oggi ? q === 'Tomorrow' : data > oggi && q === 'Tonight'
    avviso.hidden = false
    avviso.className = 'controllo ' + (storto ? 'attenzione' : 'ok')
    avviso.textContent = storto
      ? (data === oggi
          ? 'Attenzione: la serata è stasera ma sulle grafiche c’è scritto TOMORROW. Tocca «TONIGHT» prima di scaricare.'
          : 'Attenzione: la serata è di un altro giorno ma sulle grafiche c’è scritto TONIGHT.')
      : 'Sulle grafiche compare «' + q.toUpperCase() + ' ' + ($('orario').value || '') + '».'
  }

  function cambiaQuando(q) {
    if ($('quando').value === q) return
    $('quando').value = q
    aggiornaQuandoBox()
    anteprima(0)
    if (typeof locDisegna === 'function') locDisegna()
    chiamata('grafiche_quando', { chiave: chiave, la_data: $('data').value, il_quando: q })
      .then(function () { messaggio('Titolo cambiato in ' + q.toUpperCase() + ': le grafiche qui sotto sono già aggiornate.', 'ok') })
      .catch(function () { messaggio('Il titolo è cambiato qui, ma non sono riuscito a salvarlo: riprova.', 'attenzione') })
  }

  // ---------- colori ----------
  // Un colore per esperienza, salvato con la serata (colori.js, grafiche_colori): scegliendolo cambiano insieme tutte
  // le grafiche di quell'esperienza, per chiunque apra la pagina. Due riquadri uguali: sopra le grafiche (Voci
  // d'Italia) e tra le locandine (segue la locandina aperta: Voci d'Italia o Behind the Curtain).
  var pannelliPronti = false
  var PANNELLI = [
    { box: 'colori-box', esperienza: function () { return 'voci' }, modello: function () { return modelloDi(tabAttuale()) } },
    { box: 'loc-colori-box', esperienza: function () { return locCorrente === 'btc' ? 'btc' : 'voci' },
      modello: function () { return window.GRAFICHE_MODELLI[locAttuale().modello] } },
  ]
  var NOMI_ESPERIENZA = { voci: 'Voci d’Italia', btc: 'Behind the Curtain' }

  // I colori che la grafica ha adesso: quelli scelti, o quelli del template di Almagreal.
  function ternaDi(m) { return window.GRAFICHE_COLORI.scelta(m.chiave, m.nativi) || m.nativi }

  function salvaColori() {
    return chiamata('grafiche_colori', { chiave: chiave, la_data: $('data').value, i_colori: window.GRAFICHE_COLORI.tutte() })
      .catch(function (e) {
        // serata non ancora salvata: si salva adesso, e i colori partono con lei
        if (soloScarica || (e && e.message === 'chiave')) throw e
        return salva(true).then(function (ok) { if (!ok) throw new Error('non salvata') })
      })
  }

  function cambiaColori(esperienza, coppia) {
    window.GRAFICHE_COLORI.cambia(esperienza, coppia)
    aggiornaColori()
    anteprima(0)
    locDisegna()
    salvaColori().then(function () {
      messaggio(coppia ? 'Colori di ' + NOMI_ESPERIENZA[esperienza] + ' cambiati su tutte le sue grafiche e salvati con la serata.'
        : 'Grafiche di ' + NOMI_ESPERIENZA[esperienza] + ' tornate ai colori di Almagreal.', 'ok')
    }).catch(function () {
      messaggio('I colori sono cambiati qui, ma non sono riuscito a salvarli con la serata' + (soloScarica ? ': riprova.' : ': si salveranno appena scrivi la prima voce.'), 'attenzione')
    })
  }

  function costruisciPannello(p) {
    var box = $(p.box)
    if (!box) return
    var dentro = box.querySelector('.pannello-colori')
    p.tavolozza = el('div', 'tavolozza')
    p.tavolozza.setAttribute('role', 'group')
    p.tavolozza.setAttribute('aria-label', 'Colori pronti')
    dentro.appendChild(p.tavolozza)
    var misura = el('div', 'su-misura')
    p.campi = {}
    ;[['fondo', 'Codice del fondo', '#f5efe3'], ['titolo', 'Codice del titolo e delle figure', '#7c3d36'], ['scritte', 'Codice delle scritte (nomi, programma, data)', '#9b0707']].forEach(function (c) {
      var w = el('div')
      var id = p.box + '-' + c[0]
      var lab = el('label', null, c[1])
      lab.htmlFor = id
      var riga = el('div', 'codice')
      var hex = el('input')
      hex.id = id
      hex.type = 'text'
      hex.setAttribute('inputmode', 'latin')
      hex.setAttribute('autocomplete', 'off')
      hex.spellcheck = false
      hex.placeholder = c[2]
      hex.maxLength = 7
      var pick = el('input')
      pick.type = 'color'
      pick.setAttribute('aria-label', c[1])
      hex.addEventListener('change', function () { scriviColore(p, c[0], hex.value) })
      pick.addEventListener('change', function () { scriviColore(p, c[0], pick.value) })
      riga.appendChild(hex)
      riga.appendChild(pick)
      w.appendChild(lab)
      w.appendChild(riga)
      misura.appendChild(w)
      p.campi[c[0]] = { hex: hex, pick: pick }
    })
    dentro.appendChild(misura)
    var azioni = el('div', 'azioni')
    var orig = el('button', null, 'Rimetti i colori di Almagreal')
    orig.type = 'button'
    orig.addEventListener('click', function () { cambiaColori(p.esperienza(), null) })
    azioni.appendChild(orig)
    dentro.appendChild(azioni)
    p.stato = el('div', 'controllo')
    p.stato.setAttribute('role', 'status')
    dentro.appendChild(p.stato)
  }

  function aggiornaPannello(p) {
    if (!p.tavolozza) return
    var m = p.modello()
    if (!m || !m.nativi) { $(p.box).hidden = true; return }
    $(p.box).hidden = false
    var C = window.GRAFICHE_COLORI
    var esp = p.esperienza()
    var scelta = C.coppia(esp)
    var ora = ternaDi(m)
    p.tavolozza.textContent = ''
    C.PRONTI.forEach(function (c) {
      var b = el('button')
      b.type = 'button'
      b.title = c.nome
      b.setAttribute('aria-pressed', !!scelta && c.fondo === scelta.fondo && c.scritte === scelta.scritte)
      var provino = el('span', 'provino', c.nome)
      provino.style.background = c.fondo
      provino.style.color = c.scritte
      b.appendChild(provino)
      b.addEventListener('click', function () { cambiaColori(esp, { fondo: c.fondo, scritte: c.scritte, titolo: c.titolo || null }) })
      p.tavolozza.appendChild(b)
    })
    ;['fondo', 'titolo', 'scritte'].forEach(function (k) { p.campi[k].hex.value = ora[k]; p.campi[k].pick.value = ora[k] })
    var k = Math.min(C.contrasto(ora.fondo, ora.scritte), C.contrasto(ora.fondo, ora.titolo))
    // i QR del ringraziamento seguono il colore di Voci d'Italia: con il fondo scuro molti telefoni non li leggono
    var grazie = window.GRAFICHE_MODELLI['ledwall-grazie']
    var qr = esp === 'voci' && scelta && C.luminosita(ternaDi(grazie).fondo) < C.luminosita(ternaDi(grazie).scritte)
    if (k < 3) {
      p.stato.className = 'controllo attenzione'
      p.stato.textContent = 'Un colore si somiglia troppo al fondo: sulla grafica si leggerebbe male. Cambialo con uno più diverso.'
    } else if (qr) {
      p.stato.className = 'controllo attenzione'
      p.stato.textContent = AVVISO_QR
    } else {
      p.stato.className = 'controllo ok'
      p.stato.textContent = 'I colori si distinguono bene' + (scelta ? '.' : ' (sono quelli originali di Almagreal, grafica per grafica).')
    }
  }

  function aggiornaColori() { PANNELLI.forEach(aggiornaPannello) }

  function scriviColore(p, quale, valore) {
    var C = window.GRAFICHE_COLORI
    var pulito = C.pulisci(valore)
    if (!pulito) return
    var ora = ternaDi(p.modello())
    if (pulito === ora[quale]) return
    var esp = p.esperienza()
    var prima = C.coppia(esp)
    var nuova = { fondo: ora.fondo, scritte: ora.scritte, titolo: prima ? prima.titolo : null }
    nuova[quale] = pulito
    // cambiando fondo o scritte il titolo torna a seguire il template, a meno che non sia lui quello toccato
    if (quale !== 'titolo') nuova.titolo = null
    cambiaColori(esp, nuova)
  }

  // ---------- avvio ----------
  function errore(testo) {
    $('contenuto').hidden = true
    var e = $('errore')
    e.hidden = false
    e.textContent = testo
  }

  function avvia() {
    if (!chiave) { errore('Questo indirizzo non è completo: usa il link che ti ha mandato Osaid (finisce con un codice lungo dopo il simbolo #).'); return }
    elenco = $('elenco')
    preparaListe()
    $('contenuto').hidden = false
    try { $('chisei').value = localStorage.getItem('grafiche-chisei') || '' } catch (e) {}
    if (soloScarica) document.body.classList.add('solo-scarica')
    // Cambiando l'indirizzo a mano la pagina non si ricarica da sola: senza questo resterebbe la serata di prima.
    window.addEventListener('hashchange', function () { location.reload() })
    if (vistaSemplice) {
      $('solo-completo').hidden = true
      $('sezione-locandine').hidden = true
    }

    chiamata('grafiche_elenco', { chiave: chiave }).then(function (lista) {
      salvate = lista || []
      var bozza = bozzaLocale(false)
      if (dataDaLink) {
        $('data').value = dataDaLink
        scriviForm({})
        return dataCambiata()
      }
      if (bozza && bozza.dati) {
        // Si riprende quello che si stava scrivendo; dal database si legge solo a che punto è la serata.
        $('data').value = bozza.data || oggiIso()
        dataAperta = $('data').value
        return chiamata('grafiche_leggi', { chiave: chiave, la_data: dataAperta }).then(function (r) {
          if (r) {
            scriviForm(r.dati)
            esisteNelDb = true
            salvataAlle = r.aggiornato_il
            mostraConferma(r.stato, r.confermata_il, r.confermata_da)
          }
          var salvata = r ? JSON.stringify(leggiForm()) : null
          scriviForm(bozza.dati)
          if (bozza.chi && !$('chisei').value) $('chisei').value = bozza.chi
          var st = $('stato-serata')
          if (!r) {
            ultimoSalvato = JSON.stringify(leggiForm())
            st.className = 'stato nuova'
            st.textContent = 'Giorno nuovo, non ancora salvato: si salva appena cambi qualcosa. Oppure copia qui una serata dall’elenco qui sotto.'
          } else if (JSON.stringify(leggiForm()) !== salvata) {
            ultimoSalvato = salvata
            st.className = 'stato'
            st.textContent = 'Ho ripreso quello che stavi scrivendo: lo salvo tra un attimo.'
            programmaSalvataggio()
          } else {
            ultimoSalvato = salvata
            st.className = 'stato'
            st.textContent = testoSalvata(r)
          }
          aggiornaBarra()
          disegnaSalvate()
        })
      }
      if (salvate.length) {
        // Punto di partenza: oggi; se oggi non è ancora scritto, si parte da cantanti e programma dell'ultima serata salvata.
        return chiamata('grafiche_leggi', { chiave: chiave, la_data: salvate[0].data }).then(function (r) {
          scriviForm(r ? r.dati : {})
          dataAperta = salvate[0].data
          $('data').value = oggiIso()
          return dataCambiata()
        })
      }
      $('data').value = oggiIso()
      scriviForm({})
      return dataCambiata()
    }).then(function () {
      aggiornaTab()
      anteprima(0)
      locPronte()
      locDisegna()
    }).catch(function (e) {
      errore(e && e.message === 'chiave' ? 'Il link non è valido o è stato cambiato. Chiedi a Osaid di rimandartelo.' : 'Non riesco a collegarmi. Controlla la connessione e riapri la pagina.')
    })

    // Il giorno, le locandine, il testo da incollare, l'elenco delle serate e le note non sono la serata: non la salvano.
    function fuori(e) {
      var t = e.target
      return t.id === 'data' || t.id === 'incolla' || String(t.id).indexOf('loc-') === 0 || !!(t.closest && t.closest('.fuori-modulo'))
    }
    function riassunto(e) { var v = e.target.closest && e.target.closest('.voce'); if (v) aggiornaRiassunto(v) }
    document.addEventListener('input', function (e) {
      if (fuori(e)) return
      if (e.target.id === 'orario') { locAggiornaCampo(); locPianifica() }
      if (e.target.id === 'chisei') { try { localStorage.setItem('grafiche-chisei', e.target.value) } catch (x) {} }
      completaDalRepertorio(e)
      riassunto(e)
      cambiato()
    })
    document.addEventListener('change', function (e) { if (fuori(e)) return; completaDalRepertorio(e); riassunto(e); cambiato() })
    $('data').addEventListener('change', function () { apri($('data').value) })
    $('salvate-altre').addEventListener('click', function () { tutteLeSerate = !tutteLeSerate; disegnaSalvate() })
    $('msg-chiudi').addEventListener('click', function () { messaggio('') })
    $('nuovo-cantante').addEventListener('click', function () {
      var r = rigaCantante({ ruolo: null, nome: '' })
      aggiornaCantanti()
      r.querySelector('.cantante-nome').focus()
      cambiato()
    })
    $('nuovo-brano').addEventListener('click', function () { var v = creaVoce({ tipo: 'brano' }); elenco.appendChild(v); rinumera(); v.querySelector('.titolo').focus(); cambiato() })
    $('nuovo-solo').addEventListener('click', function () { var v = creaVoce({ tipo: 'solo' }); elenco.appendChild(v); cambiato() })
    $('compila').addEventListener('click', compila)
    $('scarica').addEventListener('click', function () { scaricaLista(TABS) })
    $('scarica-questa').addEventListener('click', function () { scaricaLista([tabAttuale()]) })
    $('video-tutti').addEventListener('click', function () { scaricaVideoLista(TABS) })
    $('video-questo').addEventListener('click', function () { scaricaVideoLista([tabAttuale()]) })
    $('conferma').addEventListener('click', conferma)
    $('quando-tonight').addEventListener('click', function () { cambiaQuando('Tonight') })
    $('quando-tomorrow').addEventListener('click', function () { cambiaQuando('Tomorrow') })
    $('nota-invia').addEventListener('click', inviaNotaPagina)
    PANNELLI.forEach(costruisciPannello)
    pannelliPronti = true
    aggiornaColori()
  }

  avvia()
})()
