# ID-Entità

> La tua identità digitale tra SPID, CIE, CNS e sicurezza online.

Progetto di Educazione Civica e TPSIT · Classe 4Bi · ITI Marconi Dalmine · Gruppo 2

Mirko Gagu · Maxim Solonaru · Mattia Riva · Marco Nania · Henry Bertoletti

## In breve

| | |
| --- | --- |
| **Argomento** | L'identità digitale in Italia: SPID, CIE, CNS, i servizi che li richiedono e la sicurezza degli accessi |
| **Target** | Chi deve usare SPID, CIE o CNS per la prima volta (adulti e anziani), con una parte utile anche a ragazzi e studenti |
| **Messaggio chiave** | L'identità digitale è come la chiave di casa: va usata con consapevolezza e custodita con cura |
| **Tono** | Semplice, rassicurante, con esempi concreti e niente gergo inutile |
| **Azione finale** | Capire quale strumento serve, come proteggere i propri accessi e cosa fare davanti a un messaggio sospetto |

Vantaggi e rischi devono essere entrambi presenti e corretti: il sito informa, non fa propaganda.

## Le pagine

| File | Contenuto |
| --- | --- |
| `index.html` | Che cos'è l'identità digitale e da dove iniziare |
| `strumenti.html` | SPID, CIE e CNS: cosa sono, come si ottengono, tabella comparativa |
| `servizi.html` | INPS, app IO, Fascicolo Sanitario, Agenzia Entrate, ANPR, PagoPA e altri |
| `sicurezza.html` | Password, verifica in due passaggi, phishing, crittografia, impronta digitale |
| `quiz.html` | Cinque domande con punteggio finale |
| `fonti.html` | Fonti istituzionali consultate |

## Struttura

```
id-entita-4bi-gruppo2/
|-- index.html
|-- strumenti.html
|-- servizi.html
|-- sicurezza.html
|-- quiz.html
|-- fonti.html
|-- css/style.css
|-- js/main.js
|-- js/quiz.js
|-- img/
`-- README.md
```

## Come lo costruiamo

Sito statico multipagina in HTML, CSS e JavaScript puri, senza framework.

Il CSS sta in un unico file con variabili colore, flexbox per il menu, grid per le card e una media query a 768px.

Il JavaScript fa solo due cose: apre e chiude il menu mobile (`main.js`) e calcola il punteggio del quiz (`quiz.js`).

Regola d'oro: usiamo solo ciò che sappiamo spiegare. Niente array, cicli, oggetti, localStorage, fetch o moduli come colonna portante. Le FAQ usano `<details>`, senza una riga di JavaScript.

Niente form che chiedono password o credenziali e nessun dato personale raccolto.

## Divisione del lavoro

| Componente | Contributo |
| --- | --- |
| Mirko Gagu | da definire |
| Maxim Solonaru | da definire |
| Mattia Riva | da definire |
| Marco Nania | da definire |
| Henry Bertoletti | da definire |

Ruoli possibili: ricerca contenuti, HTML, CSS, quiz JS, test e verifica, esposizione.

Tempi: 3-4 giorni. Giorno 1 decisioni e ricerca, giorno 2 contenuti e HTML, giorno 3 CSS e quiz, giorno 4 README, test ed esposizione.

## Fonti

AGID · [agid.gov.it](https://www.agid.gov.it)  
SPID · [spid.gov.it](https://www.spid.gov.it)  
CIE · [cartaidentita.interno.gov.it](https://www.cartaidentita.interno.gov.it)  
App IO · [io.italia.it](https://www.io.italia.it)  
INPS · [inps.it](https://www.inps.it)  
Salute · [salute.gov.it](https://www.salute.gov.it)  
Garante Privacy · [garanteprivacy.it](https://www.garanteprivacy.it)  
Polizia di Stato · [poliziadistato.it](https://www.poliziadistato.it)  
ANPR · [anpr.interno.it](https://www.anpr.interno.it)  
PagoPA · [pagopa.gov.it](https://www.pagopa.gov.it)

## IA utilizzata

OpenCode con modello SubQ Savant, per scaffolding, struttura HTML/CSS, logica del quiz e revisione dei testi.

Prompt principali: scaffolding del sito multipagina; CSS di base con header, card, quiz e responsive; quiz in JavaScript con `getElementById`, `.checked`, if/else e `textContent`.

Tutto ciò che è stato generato è stato letto, verificato e adattato dal gruppo. Ogni componente deve saper spiegare codice e scelte.

## Avvio

Apri `index.html` nel browser, oppure:

```bash
python3 -m http.server 8000
```

poi vai su `http://localhost:8000`.

## Prima della consegna

- [ ] Ogni link e ogni pagina funzionano
- [ ] Il quiz funziona su computer e telefono
- [ ] Il menu mobile si apre e si chiude
- [ ] I testi sono stati confrontati con le fonti
- [ ] Il README è completo
- [ ] Il docente ha accesso al repository
- [ ] L'esposizione è stata provata a tempo, con tutti i componenti
