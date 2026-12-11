# ID-Entità

La tua identità digitale tra SPID, CIE, CNS e sicurezza online.

Progetto di Educazione Civica e TPSIT, classe 4Bi, ITI Marconi Dalmine, gruppo 2.

Questo README è il documento di lavoro del gruppo: contiene l'argomento, il target, la mappa del sito, i contenuti da scrivere, le scelte tecniche, la divisione del lavoro e le fonti.

## Componenti del gruppo

Mirko Gagu, Maxim Solonaru, Mattia Riva, Marco Nania, Henry Bertoletti.

## Argomento, target e messaggio chiave

Argomento: l'identità digitale in Italia. SPID, CIE e CNS, i servizi online che li richiedono (INPS, app IO, Fascicolo Sanitario Elettronico, Agenzia delle Entrate, ANPR, PagoPA e altri) e la sicurezza degli accessi: password, verifica in due passaggi, phishing, crittografia spiegata semplice, impronta digitale.

Target primario: chiunque debba attivare o usare SPID, CIE o CNS per la prima volta, adulti e anziani compresi.

Target secondario: ragazzi e studenti che vogliono capire come proteggere i propri account e la propria impronta digitale.

Messaggio chiave: l'identità digitale è come la chiave di casa. Va usata con consapevolezza e custodita con cura.

Tono: rassicurante, semplice, concreto. Frasi brevi, esempi reali, niente gergo inutile. Il sito informa e non fa propaganda: vantaggi e rischi dell'identità digitale devono essere entrambi presenti e corretti.

Azione finale: il visitatore esce dal sito sapendo quale strumento gli serve, come proteggere i suoi accessi e cosa fare se riceve un messaggio sospetto. Il quiz finale serve a verificarlo.

## Mappa delle pagine e contenuti

### index.html – Home

Presenta il sito e il concetto di identità digitale. Contiene un'introduzione breve, le card verso le sezioni principali e una piccola guida "da dove iniziare". Deve rispondere subito a tre domande: cos'è l'identità digitale, perché mi serve, da dove parto.

### strumenti.html – SPID, CIE e CNS

Spiega i tre strumenti principali, uno per sezione.

SPID: credenziali digitali (username, password e secondo fattore) emesse da un provider accreditato, non è una carta fisica. Si ottiene online, gratuitamente, con documento d'identità, tessera sanitaria, email e telefono. Funziona da computer e da telefono. Le credenziali non si condividono mai.

CIE: carta d'identità elettronica con chip, rilasciata dal Comune. Vale come documento fisico e come identità digitale. Servono carta, PIN, PUK e un telefono con NFC (o un lettore). PIN e PUK vanno conservati con cura.

CNS: tessera con chip emessa da Regioni, Camere di Commercio e ordini professionali. Serve per alcuni servizi sanitari, regionali e professionali, di solito con lettore di smart card. Oggi SPID e CIE coprono la maggior parte dei servizi.

Chiude una tabella comparativa con le colonne: strumento, cos'è, come si ottiene, cosa serve.

### servizi.html – Dove ti serve

Mostra i servizi più comuni che richiedono un'identità digitale, ognuno con una riga che spiega a cosa serve e quale strumento accetta:

INPS, per pensioni, NASpI, ISEE e certificazioni.

App IO, per i servizi pubblici sul telefono e i pagamenti.

Fascicolo Sanitario Elettronico, per referti, ricette e vaccinazioni.

Agenzia delle Entrate, per il 730 precompilato e il cassetto fiscale.

ANPR, per i certificati anagrafici.

PagoPA, per i pagamenti verso gli enti pubblici.

Scuola e università, per iscrizioni e segreteria online.

Comune, per certificati e pratiche locali.

Una nota finale ricorda che ogni ente decide quali strumenti accettare e che il dominio va sempre controllato nella barra degli indirizzi.

### sicurezza.html – Proteggere l'identità

Cinque sezioni.

Password: lunga meglio che complicata, una diversa per ogni sito, mai condivisa, eventualmente con un gestore di password. Esempio di password forte: una frase di più parole.

Verifica in due passaggi: secondo fattore con app o telefono, meglio l'app degli SMS, il codice OTP non si dice a nessuno, i codici di recupero si conservano offline.

Phishing: scenario realistico con un SMS finto dell'INPS che chiede un accesso urgente. Segnali da riconoscere: fretta, link con dominio strano, richiesta di password o OTP. Cosa fare: non cliccare, cancellare, verificare sul sito ufficiale.

Crittografia spiegata semplice, con FAQ: cosa significa il lucchetto nel browser (connessione cifrata, non sito sicuro per forza), perché le password non sono salvate in chiaro (hash non reversibile), perché il codice OTP cambia ogni volta.

Impronta digitale: post, commenti, like, iscrizioni, ricerche. Pensa prima di pubblicare, controlla la privacy, cerca il tuo nome ogni tanto, cancella vecchi account.

### quiz.html – Quiz

Cinque domande con una sola risposta corretta, punteggio finale e un messaggio diverso in base al risultato. Argomenti: password sicura, lucchetto del browser, phishing via SMS, CNS, impronta digitale. Le risposte corrette non sono mostrate nella pagina prima del controllo.

### fonti.html – Fonti

Elenco dei siti istituzionali consultati: AGID (agid.gov.it), SPID (spid.gov.it), CIE (cartaidentita.interno.gov.it), App IO (io.italia.it), INPS (inps.it), Ministero della Salute (salute.gov.it), Garante Privacy (garanteprivacy.it), Polizia di Stato (poliziadistato.it), ANPR (anpr.interno.it), PagoPA (pagopa.gov.it).

Ogni fonte va controllata manualmente prima della consegna. Distinguere i fatti (tratti dalle fonti) dalle opinioni e dai consigli pratici.

## Requisiti della consegna

Una pagina iniziale di introduzione e una struttura facile da navigare.

Separazione tra HTML, CSS e JavaScript, con file esterni.

Grafica coerente con il target, testi leggibili, immagini pertinenti.

Almeno una funzionalità interattiva in JavaScript utile ai contenuti.

Una sezione con le fonti.

Controllo manuale di link, navigazione e funzionalità prima della consegna.

Progetto caricato in un repository GitHub condiviso con il gruppo e accessibile al docente. La pubblicazione su GitHub Pages è facoltativa.

README con: titolo e componenti, argomento/target/messaggio, funzionalità, suddivisione del lavoro, fonti, strumenti di IA usati e prompt principali.

Esposizione di gruppo di 10-15 minuti con il sito come supporto. Tutti devono intervenire e saper spiegare il progetto.

## Scelte tecniche

Sito statico multipagina in HTML, CSS e JavaScript puri, senza framework.

```
id-entita-4bi-gruppo2/
|-- index.html
|-- strumenti.html
|-- servizi.html
|-- sicurezza.html
|-- quiz.html
|-- fonti.html
|-- css/
|   `-- style.css
|-- js/
|   |-- main.js
|   `-- quiz.js
|-- img/
`-- README.md
```

CSS: un unico foglio di stile con variabili colore in `:root`, flexbox per header e navigazione, grid per le card, una sola media query a 768px per il mobile. Transizioni leggere sui link e sulle card.

JavaScript: menu mobile in `main.js` (aggiunge e toglie una classe con if/else) e punteggio del quiz in `quiz.js`.

Regola per il codice: usiamo solo ciò che sappiamo spiegare. Il livello della classe permette `let`, if/else, funzioni, `getElementById`, `textContent` (o `innerText`), `.checked`, `onclick`/`addEventListener`, `classList`. Evitiamo di rendere fondamentali array, oggetti, cicli, localStorage, JSON, timer, fetch e moduli: se servono, devono restare piccoli e spiegabili.

Le FAQ usano `<details>` e `<summary>`: funzionano senza JavaScript.

Accessibilità: `lang="it"`, testi grandi (18px di base), buon contrasto, link chiari, `alt` per le immagini.

Nessun dato personale viene raccolto dai visitatori: niente form che chiedono password o credenziali.

## Divisione del lavoro

| Componente | Contributo |
| --- | --- |
| Mirko Gagu | da definire |
| Maxim Solonaru | da definire |
| Mattia Riva | da definire |
| Marco Nania | da definire |
| Henry Bertoletti | da definire |

Ruoli possibili: ricerca dei contenuti, struttura HTML, stile CSS, quiz JavaScript, verifica e test, esposizione.

## Tempi (3-4 giorni)

Giorno 1: decisioni (target, messaggio, struttura) e ricerca delle informazioni.

Giorno 2: scrittura dei contenuti e struttura HTML di tutte le pagine.

Giorno 3: CSS, quiz e test su telefono e computer.

Giorno 4: README, controllo finale e prova dell'esposizione.

## Fonti

AGID – agid.gov.it

SPID – spid.gov.it

CIE – cartaidentita.interno.gov.it

App IO – io.italia.it

INPS – inps.it

Ministero della Salute – salute.gov.it

Garante Privacy – garanteprivacy.it

Polizia di Stato – poliziadistato.it

ANPR – anpr.interno.it

PagoPA – pagopa.gov.it

## Strumenti di IA utilizzati

OpenCode (assistente di coding) con modello SubQ Savant, usato per lo scaffolding del progetto, la struttura HTML e CSS, la logica del quiz, i testi di base e la revisione.

Prompt principali:

1. Preparare lo scaffolding di un sito multipagina sull'identità digitale con SPID, CIE, CNS, servizi e sicurezza.
2. Scrivere il CSS di base con header, card, quiz e responsive.
3. Scrivere un quiz JavaScript usando solo getElementById, .checked, if/else e textContent.

Tutti i contenuti generati sono stati letti, verificati e adattati dal gruppo prima della pubblicazione. Ogni componente deve saper spiegare il codice e le scelte fatte.

## Come aprire il sito

Aprire `index.html` con un browser, oppure avviare un server locale dalla cartella del progetto:

```bash
python3 -m http.server 8000
```

e visitare `http://localhost:8000`.

## Prima della consegna

Controllare ogni link e ogni pagina.

Provare il quiz su computer e telefono.

Verificare che il menu mobile si apra e si chiuda.

Rileggere i testi confrontandoli con le fonti.

Completare tutte le sezioni del README.

Assicurarsi che il docente abbia accesso al repository.

Provare l'esposizione a tempo, con tutti i componenti.
