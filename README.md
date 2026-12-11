# ID-Entità

Sito web realizzato per l'attività di **Educazione Civica e TPSIT** – Classe 4Bi, ITI Marconi Dalmine, Gruppo 2.

**ID-Entità** è una guida semplice e accessibile all'identità digitale: SPID, CIE, CNS, i servizi che li richiedono e come proteggere i propri account.

## Componenti del gruppo

- Mirko Gagu
- Maxim Solonaru
- Mattia Riva
- Marco Nania
- Henry Bertoletti

## Argomento, target e messaggio chiave

- **Argomento:** l'identità digitale in Italia: SPID, CIE e CNS, i servizi online che li richiedono e la sicurezza degli accessi (password, 2FA, phishing, crittografia, impronta digitale).
- **Target:** chiunque debba attivare o usare SPID, CIE o CNS (adulti e anziani compresi), con una parte generale utile anche a ragazzi e studenti.
- **Messaggio chiave:** *l'identità digitale è come la chiave di casa: va usata con consapevolezza e custodita con cura.*
- **Tono:** rassicurante, semplice, concreto; si evitano termini tecnici inutili e si spiegano quelli necessari.

### Motivazione delle scelte comunicative

Il sito usa frasi brevi, esempi concreti e box di avviso per i rischi principali. La navigazione è lineare (Home → Strumenti → Servizi → Sicurezza → Quiz → Fonti) e i caratteri sono volutamente grandi, per risultare leggibile anche a chi non è abituato al digitale.

## Struttura del repository

```
id-entita-4bi-gruppo2/
├── index.html          # Home: cos'è l'identità digitale
├── strumenti.html      # SPID, CIE, CNS
├── servizi.html        # INPS, IO, FSE, ANPR, PagoPA, ...
├── sicurezza.html      # Password, 2FA, phishing, crittografia, digital footprint
├── quiz.html           # Quiz interattivo
├── fonti.html          # Fonti consultate
├── css/
│   └── style.css       # Stile unico del sito
├── js/
│   ├── main.js         # Menu mobile
│   └── quiz.js         # Logica del quiz
├── img/
│   └── favicon.svg     # Icona del sito
└── README.md
```

## Funzionalità

- **Navigazione multipagina** con header e footer coerenti.
- **Menu mobile** che si apre e si chiude da telefono (`main.js`).
- **Quiz interattivo** con calcolo del punteggio (`quiz.js`).
- **FAQ a fisarmonica** nella pagina Sicurezza (`<details>` / `<summary>`, senza JavaScript).
- **Layout responsive** con flexbox, grid e una media query (768px).
- **Tabella comparativa** SPID / CIE / CNS.

## Suddivisione del lavoro

| Componente | Contributo |
| --- | --- |
| Mirko Gagu | *da definire* |
| Maxim Solonaru | *da definire* |
| Mattia Riva | *da definire* |
| Marco Nania | *da definire* |
| Henry Bertoletti | *da definire* |

## Come aprire il sito

Apri `index.html` con un browser, oppure avvia un server locale dalla cartella del progetto:

```bash
python3 -m http.server 8000
```

e visita `http://localhost:8000`.

## Fonti

L'elenco completo è nella pagina [fonti.html](fonti.html). Le principali:

- AGID – agid.gov.it
- SPID – spid.gov.it
- CIE – cartaidentita.interno.gov.it
- App IO – io.italia.it
- INPS – inps.it
- Ministero della Salute – salute.gov.it
- Garante Privacy – garanteprivacy.it
- Polizia di Stato – poliziadistato.it

## Strumenti di IA utilizzati

- **OpenCode** (assistente di coding) con modello **SubQ Savant** – utilizzato per: scaffolding del progetto, struttura HTML/CSS, logica del quiz, testi di base e revisione.
- **Prompt principali:**
  1. *"Prepara lo scaffolding di un sito multipagina sull'identità digitale: SPID, CIE, CNS, servizi e sicurezza."*
  2. *"Scrivi il CSS di base: header, card, quiz, responsive, con variabili colore."*
  3. *"Scrivi un quiz in JavaScript usando solo getElementById, .checked, if/else e textContent."*
- I contenuti generati sono stati **letti, verificati e adattati** dal gruppo: nessuna informazione è stata pubblicata senza controllo sulle fonti istituzionali.

## Note

Progetto a scopo didattico. Non sostituisce i siti ufficiali degli enti citati.
