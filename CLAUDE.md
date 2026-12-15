# CLAUDE.md

## Cos'è questo file

Brief completo del progetto ID-Entità, scritto per Claude Code.
È autosufficiente: contiene il contesto, la consegna, i vincoli, lo stato del repository e le convenzioni del gruppo. Leggilo tutto prima di scrivere codice, e non dare per scontato nulla di ciò che non è scritto qui.

## Il progetto in breve

| Voce | Valore |
| --- | --- |
| Nome del sito | ID-Entità |
| Sottotitolo | La tua identità digitale tra SPID, CIE, CNS e sicurezza online |
| Tipo | Sito statico multipagina in HTML, CSS e JavaScript puri |
| Lingua | Italiano (interfaccia, testi, commenti del codice, nomi delle variabili) |
| Scuola | ITI Marconi, Dalmine (BG) |
| Classe | 4Bi |
| Gruppo | Gruppo 2 |
| Componenti | Mirko Gagu, Maxim Solonaru, Mattia Riva, Marco Nania, Henry Bertoletti |
| Repo GitHub | https://github.com/mirkosio/id-entita-4bi-gruppo2 |
| Cartella locale | /home/mirkosio/id-entita-4bi-gruppo2 |

Attenzione ai nomi: è **Mattia Riva**, non "Mattia Goat Riva" (errore presente nel file dei gruppi della classe).

## La consegna (riassunto completo della traccia)

Attività di Educazione Civica e TPSIT, classe 4Bi. Obiettivo: realizzare, lavorando in gruppo, un sito web che comunichi in modo efficace i pro e i contro dell'identità digitale, da usare poi come supporto per un'esposizione orale davanti alla classe.

### Parte 1 - Comunicazione efficace

Un sito efficace parla a qualcuno in particolare, non a tutti. Prima di scrivere codice vanno decisi:
1. il target,
2. il messaggio chiave (una frase che il visitatore deve ricordare dopo 30 secondi),
3. tono e linguaggio adatti al target,
4. struttura e formato (quiz, infografica, domande e risposte, fumetto, confronto pro/contro),
5. azione finale (cosa deve fare o pensare il visitatore).

I pro e i contro devono essere entrambi presenti e corretti: il sito informa, non fa propaganda.

Contenuti richiesti: introdurre il concetto di identità digitale, illustrare vantaggi e rischi, proporre comportamenti responsabili. Ogni gruppo sceglie un argomento da approfondire concordandolo con il docente. Inserire almeno un esempio concreto o uno scenario realistico, un confronto tra vantaggi e rischi, consigli pratici per il target. Riportare le fonti, preferendo quelle istituzionali. Distinguere i fatti dalle opinioni e dalle proposte non ancora attuate.

Uso dell'IA: consentito come supporto (codice, testi, grafica), ma il merito valutato è nelle scelte del gruppo. Va dichiarato nel README quali strumenti sono stati usati e i prompt principali. I contenuti generati vanno controllati. Regola d'oro: usare solo ciò che si sa spiegare. Ogni componente potrà essere chiamato a spiegare codice, funzionalità e scelte.

### Parte 2 - Progettazione e sviluppo (TPSIT)

Realizzare il sito con HTML, CSS e JavaScript, applicando gli argomenti di laboratorio.

Requisiti tecnici:
- una pagina iniziale che introduca l'argomento e una struttura organizzata in pagine o sezioni facilmente navigabili;
- separazione tra struttura HTML, fogli di stile CSS e script JavaScript, con file esterni;
- grafica coerente con il target, testi leggibili, immagini pertinenti;
- almeno una funzionalità interattiva in JavaScript utile alla comunicazione dei contenuti;
- una sezione dedicata alle fonti;
- controllo manuale di link, navigazione e funzionalità interattive prima della consegna.

Esempi di funzionalità interattive: quiz con punteggio, vero o falso, simulazione di scenari, checklist di sicurezza, FAQ interattive. Non raccogliere dati personali reali, password o credenziali dei visitatori.

Organizzazione: dividere il lavoro tra i componenti (ricerca, grafica, sviluppo, verifica, esposizione). Tutti devono contribuire e conoscere il progetto nel suo complesso. Caricare il progetto in un repository GitHub condiviso dal gruppo. GitHub Pages è facoltativo. Non sono richieste pipeline o GitHub Actions.

### Parte 3 - Esposizione di gruppo

Presentazione del lavoro alla classe usando il sito come supporto, durata indicativa 10-15 minuti più domande. Durante l'esposizione: presentare argomento, target e messaggio; spiegare i concetti; mostrare esempi e comportamenti responsabili; mostrare il sito motivando le scelte; dimostrare le funzionalità JavaScript; descrivere la divisione del lavoro e l'uso dell'IA. Tutti i componenti devono intervenire attivamente. Non leggere semplicemente i testi del sito.

### Cosa consegnare

- Link al repository GitHub accessibile al docente con tutti i file.
- Link al sito su GitHub Pages, se pubblicato.
- README.md nel repository con: titolo e componenti; argomento, target e messaggio chiave con motivazione; funzionalità principali; divisione del lavoro e contributo dei singoli; fonti consultate; strumenti di IA utilizzati e prompt principali.

### Criteri di valutazione (sintesi)

Educazione Civica: target chiaro e coerente, messaggio riconoscibile, analisi equilibrata di vantaggi e rischi, tono e formato adatti, contenuti corretti con fonti affidabili, riflessione critica, chiarezza dell'esposizione e capacità di rispondere alle domande.

TPSIT: qualità del codice HTML, CSS e JS; funzionamento del sito, navigazione e interattività; coerenza grafica, leggibilità e usabilità; documentazione e capacità di spiegare le scelte tecniche.

Trasversale: collaborazione, contributo individuale, uso consapevole e dichiarato dell'IA.

## Glossario utile

- **SPID**: Sistema Pubblico di Identità Digitale. Credenziali digitali (username, password e un secondo fattore) emesse da provider accreditati.
- **CIE**: Carta d'Identità Elettronica. Tessera fisica con chip rilasciata dal Comune, usabile anche come identità digitale con PIN e PUK.
- **CNS**: Carta Nazionale dei Servizi. Tessera con chip emessa da Regioni, Camere di Commercio e ordini professionali, spesso usata con un lettore di smart card.
- **OTP**: codice temporaneo a usato e getta, usato come secondo fattore di autenticazione.
- **2FA**: verifica in due passaggi (password più un secondo fattore, come un codice su app o telefono).
- **Phishing**: truffa che finge di essere un ente affidabile per farsi consegnare dati, password o codici.
- **Impronta digitale (digital footprint)**: insieme delle tracce lasciate online (post, commenti, iscrizioni, ricerche).
- **Hash**: impronta matematica non reversibile di un dato, usata per non salvare le password in chiaro.
- **HTTPS**: connessione cifrata al sito, indicata dal lucchetto nel browser. Non garantisce che il sito sia onesto.

## Argomento, target e messaggio chiave

- **Argomento**: l'identità digitale in Italia. SPID, CIE e CNS, i servizi che li richiedono (INPS, app IO, Fascicolo Sanitario Elettronico, Agenzia delle Entrate, ANPR, PagoPA, banche, scuola, Comune) e la sicurezza degli accessi (password, 2FA, phishing, crittografia semplice, impronta digitale).
- **Target primario**: chi deve attivare o usare SPID, CIE o CNS per la prima volta, adulti e anziani compresi.
- **Target secondario**: ragazzi e studenti che vogliono proteggere i propri account e la propria impronta digitale.
- **Messaggio chiave**: l'identità digitale è come la chiave di casa, va usata con consapevolezza e custodita con cura.
- **Tono**: semplice, rassicurante, concreto. Frasi brevi, esempi reali, niente gergo inutile.
- **Azione finale**: il visitatore capisce quale strumento gli serve, come proteggere gli accessi e cosa fare davanti a un messaggio sospetto. Il quiz verifica questo.

## Mappa delle pagine e contenuti

| File | Contenuto |
| --- | --- |
| `index.html` | Introduzione: cos'è l'identità digitale, vantaggi e rischi, "da dove iniziare", card verso le sezioni |
| `strumenti.html` | SPID, CIE e CNS: cosa sono, come si ottengono, cosa serve, tabella comparativa, novità (IT-Wallet) |
| `servizi.html` | INPS, app IO, Fascicolo Sanitario Elettronico, Agenzia delle Entrate, ANPR, PagoPA, scuola, Comune, banche e quale identità accettano |
| `sicurezza.html` | Simulazione di un SMS truffa, password, verifica in due passaggi, crittografia con FAQ, impronta digitale, cosa fare dopo una truffa |
| `quiz.html` | Cinque domande a risposta singola, punteggio finale e messaggio in base al risultato |
| `fonti.html` | Fonti istituzionali consultate, nota su fatti e opinioni, crediti di immagini e tecnologie |

Dettagli già decisi per i contenuti:
- Nella pagina strumenti, per ogni strumento: cos'è, come si ottiene, cosa serve, punti di forza, attenzione.
- Nella pagina servizi, per ogni servizio una riga su cosa permette di fare.
- Nella pagina sicurezza, cinque sezioni: password, 2FA, phishing, crittografia, digital footprint.
- Nel quiz, argomenti: password sicura, lucchetto del browser, phishing via SMS, CNS, impronta digitale.

## Stato attuale del repository

Il sito è completo e funzionante (14 dicembre 2026):
- le 6 pagine HTML hanno testi, menu e footer. Menu e footer sono ripetuti in ogni pagina: una modifica va fatta in tutte e sei;
- `css/style.css` contiene tutto il nostro stile, diviso in parti numerate;
- `js/quiz.js` gestisce il quiz, `js/scenario.js` la simulazione dell'SMS truffa, `js/serrature.js` la porta con due serrature, `js/servizi.js` il filtro dei servizi, `js/sicurezza.js` la password e il messaggio cifrato;
- `img/` contiene foto da Wikimedia Commons e da siti ufficiali (provenienze in `fonti.html`), il logo ID-Entità (intero, icona per header e favicon) e illustrazioni SVG nostre (lucchetto, servizi, quiz);
- `docs/traccia.md` è la consegna originale del docente;
- `docs/guida-codice.md` spiega al gruppo funzioni e scelte. Va aggiornata insieme al codice;
- `docs/scaletta-esposizione.md` divide l'esposizione tra i cinque componenti.

Manca ancora, da parte del gruppo: rilettura dei testi sulle fonti, prova sul computer, prova dell'esposizione. La lista è in fondo al `README.md`.

## Tecnologie usate

Nessun framework e nessuna libreria: il sito è fatto con HTML, CSS e JavaScript puri, in file separati. Si apre con un doppio clic su `index.html`, senza installare nulla.

L'unica risorsa esterna è stata il carattere Atkinson Hyperlegible, ora salvato nella cartella `fonts/`: il sito funziona anche senza Internet (se il carattere manca, usa Verdana).

Cose da ricordare:
- il nostro stile sta tutto in `css/style.css`;
- niente variabili CSS: i colori sono scritti direttamente in ogni regola. Le regole con la `@` sono i due `@font-face` del carattere e una sola `@media (max-width: 800px)` in fondo al file, per il telefono. Non aggiungerne altre senza chiedere;
- il JavaScript è diviso per funzione: `quiz.js`, `scenario.js`, `serrature.js`, `servizi.js`, `sicurezza.js`;
- non aggiungere framework o librerie senza chiedere al gruppo.

## Livello della classe e vincoli didattici

La cosa più importante: il codice deve essere comprensibile e spiegabile da studenti di 4ª superiore, non solo funzionante. Ogni componente del gruppo può essere interrogato dal docente.

Cosa sanno fare in **HTML**: struttura del documento, tag semantici, link e menu tra pagine, immagini, liste, tabelle, form di base, attributi di accessibilità.

Cosa sanno fare in **CSS**: selettori, pseudo-classi, box model, unità, colori, tipografia, flexbox, grid, position e z-index, media query, variabili CSS. Hanno visto anche pseudo-elementi, gradient, transizioni e animazioni, ma non sono argomenti consolidati.

Cosa sanno fare in **JavaScript** (livello verificato in laboratorio): variabili `let`, tipi di base, if/else, operatori, funzioni con parametri e return, `document.getElementById`, `textContent`, `classList`, eventi semplici (`onclick`, `addEventListener`), `.checked`.

Ultima lezione di JavaScript in TPS (prof Arcidiacono, 13 novembre 2026, file `script13-11.js` su Teams): `let`, `Number(prompt())`, `console.log`, `alert`, operatori di confronto, `==` e `===`, `if / else if / else`, `&&` e `||`. Il JavaScript del sito va tenuto a questo livello, più `getElementById`, `textContent`, `className`/`classList`, `.checked` e `addEventListener`.

Nel CSS evitare: `:has()`, `clamp()`, `min()`, `repeat(auto-fit, minmax())`, `aspect-ratio`, `transform`. Le griglie si scrivono con `1fr 1fr 1fr`.

Cosa **non** hanno fatto: array, oggetti, cicli, `createElement`/`appendChild`, template literal, `localStorage`, JSON, timer, `fetch`, `try/catch`, moduli o più file JS con import.

Regola: si possono usare anche cose non fatte, ma solo se facili da spiegare e mai come colonna portante. Meglio evitare: array, cicli, oggetti, `localStorage`, JSON, `fetch`, moduli. Se una funzionalità li richiede, scegli una soluzione più semplice.

**Framework**: il docente ha detto che si possono usare anche framework, purché il gruppo sappia spiegarli in linea generale. Il gruppo ha però scelto HTML, CSS e JavaScript puri, per poter spiegare tutto con le proprie competenze. Non aggiungere framework o librerie senza chiedere.

## Convenzioni del gruppo

- Tutto in italiano: testi del sito, commenti nel codice, nomi delle variabili e delle funzioni (es. `punteggio`, `menu`, `domanda`).
- Commenti brevi in italiano su ogni blocco JavaScript, così ogni componente può spiegarlo.
- Niente separatori a pallino nei testi, nei titoli o nel footer.
- Niente emoji nei contenuti del sito e nella documentazione.
- Niente estetica "da AI": niente gradienti esagerati, vetro, testi generici da marketing. Stile leggibile e adatto a un pubblico ampio, ma non spoglio: foto, schede e piccole interazioni al posto di lunghe colonne di testo. Il motivo guida è la chiave: il logo, la metafora della chiave di casa e le serrature spiegate nelle pagine.
- Font di base grande (18px circa), buon contrasto, link chiari, `alt` per le immagini.
- Nomi dei file in minuscolo, senza spazi.
- Commit in italiano, brevi e descrittivi.
- Un solo foglio di stile `css/style.css`; JavaScript in un file per funzione: `quiz.js` (quiz), `scenario.js` (simulazione), `serrature.js` (porta), `servizi.js` (filtro), `sicurezza.js` (password e messaggio cifrato).

## Regole sui contenuti

- Non inventare informazioni. Se non sei sicuro di un dato (numeri, requisiti, date), scrivi che va verificato e indica la fonte da controllare.
- Usa le fonti istituzionali: AGID, SPID, CIE, App IO, INPS, Ministero della Salute, Garante Privacy, Polizia di Stato, ANPR, PagoPA.
- Distingui i fatti dalle opinioni e dai consigli pratici.
- Vantaggi e rischi dell'identità digitale devono essere entrambi presenti.
- Non inserire form che chiedono password, credenziali o dati personali reali.
- Usare immagini libere o tratte dai siti ufficiali, salvate in `img/` e con provenienza (e licenza, se nota) in `fonti.html`.

## Divisione del lavoro e tempi

| Componente | Ruolo |
| --- | --- |
| Mirko Gagu | Sviluppo full-stack con IA |
| Maxim Solonaru | Sviluppo full-stack con IA |
| Mattia Riva | Ideazione: messaggio, esempi e tono |
| Henry Bertoletti | Ricerca e fonti |
| Marco Nania | Test del codice |

All'esposizione intervengono tutti.

Tempi previsti: 3-4 giorni.
- Giorno 1: decisioni (target, messaggio, struttura) e ricerca.
- Giorno 2: contenuti e HTML.
- Giorno 3: CSS, quiz e test.
- Giorno 4: README, controllo finale, prova dell'esposizione.

Non è garantito che tutti lavorino da casa: il progetto deve restare semplice e la collaborazione passa dal repository GitHub.

## Uso dell'IA e trasparenza

L'IA è consentita come supporto. Nel README vanno dichiarati gli strumenti usati e i prompt principali. Già dichiarati: Claude (Claude Code) e OpenCode con modello SubQ Savant. Se si usa un altro strumento, va aggiunto.

Regola d'oro: pubblicare solo ciò che si è in grado di spiegare. Nessun componente deve consegnare codice che non capisce.

## Cosa ci aspettiamo da Claude Code

- Prima di scrivere molto codice, proponi la soluzione e spiega il perché in poche righe.
- Preferisci la soluzione più semplice che funziona e che sia spiegabile.
- Scrivi codice commentato in italiano, con nomi chiari.
- Se aggiungi una cosa che la classe non ha studiato, spiega in 2-3 righe cosa fa e come lo diremmo al docente.
- Mantieni aggiornati il README, la guida al codice e questo file quando una decisione cambia.
- Alla fine di ogni modifica: controlla i link interni, verifica che le pagine si aprano e che il quiz funzioni.
- Se un requisito è ambiguo, chiedi invece di inventare.

## Decisioni prese e aperte

Prese:
- target: chi usa SPID, CIE o CNS per la prima volta, soprattutto adulti e anziani;
- interattività: quiz, SMS truffa, porta con due serrature, cursore della password, messaggio cifrato, filtro dei servizi;
- tecnologie: HTML, CSS e JavaScript puri, senza framework;
- la pagina servizi resta separata da strumenti;
- il sito si adatta al telefono con una sola media query in fondo a `style.css` (griglie in una colonna, menu che va a capo). Niente pulsante "Menu" e niente JavaScript per il telefono (tolto `main.js`);
- il sito è pubblicato su GitHub Pages dal branch `main`: ogni push aggiorna anche https://mirkosio.github.io/id-entita-4bi-gruppo2/

Aperte:
- chi presenta quale parte all'esposizione.

## Cose da non dare per scontato

- Non assumere che il gruppo conosca array, cicli, oggetti, `localStorage`, `fetch` o i moduli.
- Non assumere che il sito sia in inglese: è tutto in italiano.
- Non assumere che si possano usare JSX, npm o strumenti di build: il repo non ne ha e il gruppo non li ha mai usati.
- Non assumere che le informazioni sui servizi pubblici siano ancora aggiornate: sono state controllate il 14 dicembre 2026 e vanno riverificate sulle fonti.
- Non assumere che tutti i 5 componenti siano disponibili contemporaneamente.
- Non assumere che si possa cambiare la struttura delle pagine senza chiedere: il gruppo la sta studiando per l'esposizione.

## Link utili

- Repository: https://github.com/mirkosio/id-entita-4bi-gruppo2
- AGID: https://www.agid.gov.it
- SPID: https://www.spid.gov.it
- CIE: https://www.cartaidentita.interno.gov.it
- App IO: https://ioapp.it
- INPS: https://www.inps.it
- Garante Privacy: https://www.garanteprivacy.it
- Polizia di Stato: https://www.poliziadistato.it
- PagoPA: https://www.pagopa.gov.it
