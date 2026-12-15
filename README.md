<div align="center">

<img src="img/logo.svg" alt="Logo ID-Entità" width="150">

# ID-Entità

**La tua identità digitale tra SPID, CIE, CNS e sicurezza online**

*L'identità digitale è come la chiave di casa: va usata con consapevolezza e custodita con cura.*

<a href="https://mirkosio.github.io/id-entita-4bi-gruppo2/"><img src="https://img.shields.io/badge/Apri_il_sito-online-f2b534?style=for-the-badge&labelColor=0f3343" alt="Apri il sito"></a>

<img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
<img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
<img src="https://img.shields.io/badge/framework-nessuno-17475c?style=flat-square" alt="Nessun framework">
<img src="https://img.shields.io/badge/responsive-computer_e_telefono-17475c?style=flat-square" alt="Funziona su computer e telefono">
<img src="https://img.shields.io/badge/GitHub_Pages-pubblicato-222222?style=flat-square&logo=githubpages&logoColor=white" alt="GitHub Pages">
<br>
<img src="https://img.shields.io/badge/Educazione_Civica_+_TPSIT-classe_4Bi-17475c?style=flat-square" alt="Educazione Civica e TPSIT, classe 4Bi">
<img src="https://img.shields.io/badge/ITI_Marconi-Dalmine-17475c?style=flat-square" alt="ITI Marconi Dalmine">
<img src="https://img.shields.io/badge/lingua-italiano-8a5a06?style=flat-square" alt="Lingua italiano">
<img src="https://img.shields.io/badge/dati_personali-nessuno_raccolto-23633f?style=flat-square" alt="Nessun dato personale raccolto">

<br><br>

<img src="docs/img/home.png" alt="La home del sito ID-Entità" width="850">

</div>

---

## Indice

- [Il gruppo](#il-gruppo)
- [Le nostre scelte](#le-nostre-scelte)
- [Le pagine](#le-pagine)
- [Funzionalità interattive](#funzionalità-interattive)
- [Come è fatto](#come-è-fatto)
- [Divisione del lavoro](#divisione-del-lavoro)
- [Fonti](#fonti)
- [Strumenti di IA](#strumenti-di-ia)

## Il gruppo

Progetto di Educazione Civica e TPSIT, ITI Marconi di Dalmine, **Gruppo 2, classe 4Bi**:
Mirko Gagu, Maxim Solonaru, Mattia Riva, Marco Nania, Henry Bertoletti.

## Le nostre scelte

| | Che cosa abbiamo deciso | Perché |
| --- | --- | --- |
| **Argomento** | L'identità digitale in Italia: SPID, CIE, CNS, i servizi che li usano e la sicurezza | Sono strumenti che tutti dovranno usare |
| **Target** | Chi usa SPID, CIE o CNS per la prima volta, soprattutto adulti e anziani | Sono le persone più esposte alle truffe e spesso senza nessuno che spieghi |
| **Messaggio chiave** | L'identità digitale è come la chiave di casa: va usata con consapevolezza e custodita con cura | È un paragone che capisce chiunque |
| **Tono** | Semplice e rassicurante, con esempi concreti | Chi ha paura di sbagliare rinuncia |
| **Azione finale** | Capire quale strumento serve e che cosa fare davanti a un messaggio sospetto | Il quiz controlla proprio questo |

Anche la grafica segue il target: testo grande, un carattere studiato per chi vede poco, contrasto alto. Il titolo della home riprende il messaggio chiave.

## Le pagine

```mermaid
flowchart LR
    H[Home<br>che cos'è, vantaggi e rischi] --> S[Strumenti<br>SPID, CIE e CNS]
    H --> V[Servizi<br>dove si usano]
    H --> X[Sicurezza<br>come proteggersi]
    S --> V
    V --> X
    X --> Q[Quiz<br>verifica finale]
    H --> F[Fonti<br>siti istituzionali]
```

<table>
  <tr>
    <td width="50%"><img src="docs/img/strumenti.png" alt="Pagina Strumenti"><br><b>Strumenti</b>: SPID, CIE e CNS a confronto, con i punti di forza e le attenzioni di ognuno</td>
    <td width="50%"><img src="docs/img/servizi.png" alt="Pagina Servizi"><br><b>Servizi</b>: INPS, app IO, Agenzia delle Entrate e altri, con il filtro per strumento</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/img/sicurezza.png" alt="Pagina Sicurezza"><br><b>Sicurezza</b>: SMS truffa, password, verifica in due passaggi, crittografia, impronta digitale</td>
    <td width="50%"><img src="docs/img/quiz.png" alt="Pagina Quiz"><br><b>Quiz</b>: cinque domande con spiegazioni, punteggio e regole da ricordare</td>
  </tr>
</table>

| File | Contenuto |
| --- | --- |
| `index.html` | Che cos'è l'identità digitale, vantaggi e rischi, da dove iniziare |
| `strumenti.html` | SPID, CIE e CNS: come si ottengono, tabella di confronto, novità |
| `servizi.html` | INPS, app IO, Fascicolo Sanitario e altri: che cosa fanno e come si entra |
| `sicurezza.html` | Simulazione di un SMS truffa, password, due passaggi, crittografia, impronta digitale |
| `quiz.html` | Cinque domande con spiegazioni, punteggio e regole finali |
| `fonti.html` | Fonti consultate, crediti delle immagini, tecnologie usate |

## Funzionalità interattive

<table>
  <tr>
    <td align="center" width="110"><img src="img/quiz.svg" alt="" width="70"></td>
    <td><b>Quiz</b><br>Controlla che si sia risposto a tutto, spiega ogni domanda, calcola il punteggio e chiude con le tre regole da ricordare. <code>js/quiz.js</code></td>
  </tr>
  <tr>
    <td align="center"><img src="img/lucchetto.svg" alt="" width="70"></td>
    <td><b>SMS truffa</b><br>Il visitatore sceglie come reagire a un falso SMS dell'INPS, vede la conseguenza e scopre i tre segnali nel messaggio. <code>js/scenario.js</code></td>
  </tr>
  <tr>
    <td align="center"><img src="img/logo-icona.svg" alt="" width="54"></td>
    <td><b>Porta con due serrature</b><br>Mostra perché la password da sola non basta a un ladro: la verifica in due passaggi. <code>js/serrature.js</code></td>
  </tr>
  <tr>
    <td align="center"><img src="img/lucchetto.svg" alt="" width="70"></td>
    <td><b>Cursore della password e messaggio cifrato</b><br>Quanto deve essere lunga una password, senza scriverne una vera, e il cifrario di Cesare con un clic. <code>js/sicurezza.js</code></td>
  </tr>
  <tr>
    <td align="center"><img src="img/servizi.svg" alt="" width="70"></td>
    <td><b>Filtro dei servizi</b><br>Si sceglie SPID, CIE o CNS e restano in evidenza i servizi che li accettano. <code>js/servizi.js</code></td>
  </tr>
</table>

Ci sono anche le **domande che si aprono** (`<details>` e `<summary>`, senza JavaScript). Il sito non salva e non chiede dati personali.

## Come è fatto

HTML, CSS e JavaScript in file separati, senza framework né librerie. Non serve installare nulla: basta aprire `index.html` con un doppio clic. Funziona anche senza Internet: il carattere Atkinson Hyperlegible è salvato nella cartella `fonts/`. Si legge bene anche sul telefono: una sola media query mette le griglie in una colonna sotto gli 800px.

```
id-entita-4bi-gruppo2/
|-- index.html, strumenti.html, servizi.html
|-- sicurezza.html, quiz.html, fonti.html
|-- css/style.css
|-- js/servizi.js       filtro dei servizi
|-- js/scenario.js      SMS truffa
|-- js/serrature.js     porta con due serrature
|-- js/sicurezza.js     password e messaggio cifrato
|-- js/quiz.js          quiz
|-- img/                foto, loghi e illustrazioni
|-- fonts/              carattere Atkinson Hyperlegible
`-- docs/
    |-- traccia.md              consegna del docente
    |-- guida-codice.md         spiegazione di file, funzioni e scelte
    |-- scaletta-esposizione.md chi presenta che cosa
    `-- img/                    screenshot per questo README
```

La [guida al codice](docs/guida-codice.md) spiega che cosa fanno ogni file, ogni funzione e ogni scelta. La consegna è in [docs/traccia.md](docs/traccia.md), la divisione dell'esposizione in [docs/scaletta-esposizione.md](docs/scaletta-esposizione.md).

## Divisione del lavoro

| Componente | Ruolo | Di che cosa si occupa |
| --- | --- | --- |
| **Mirko Gagu** | Sviluppo full-stack con IA | Progettazione, codice e repository |
| **Maxim Solonaru** | Sviluppo full-stack con IA | Progettazione, codice e stile |
| **Mattia Riva** | Ideazione | Supporto alle idee: messaggio, esempi e tono |
| **Henry Bertoletti** | Ricerca e fonti | Confronto dei testi con le fonti ufficiali |
| **Marco Nania** | Test del codice | Prova di link, menu e quiz sul computer |

## Fonti

Tutte le pagine consultate, con i link precisi, sono in [fonti.html](fonti.html). Le principali:

| Argomento | Fonti |
| --- | --- |
| SPID | [spid.gov.it](https://www.spid.gov.it), [agid.gov.it](https://www.agid.gov.it) |
| CIE | [cartaidentita.interno.gov.it](https://www.cartaidentita.interno.gov.it) |
| CNS | [Sistema Tessera Sanitaria](https://sistemats1.sanita.finanze.it/portale/it/modalita-di-accesso-con-ts_cns) |
| Servizi | [inps.it](https://www.inps.it), [ioapp.it](https://ioapp.it), [agenziaentrate.gov.it](https://www.agenziaentrate.gov.it), [anagrafenazionale.interno.it](https://www.anagrafenazionale.interno.it), [fascicolosanitario.gov.it](https://www.fascicolosanitario.gov.it), [pagopa.gov.it](https://www.pagopa.gov.it) |
| Sicurezza | [garanteprivacy.it](https://www.garanteprivacy.it), [cert-agid.gov.it](https://cert-agid.gov.it), [commissariatodips.it](https://www.commissariatodips.it) |

Le foto vengono da Wikimedia Commons e da siti indicati in `fonti.html`, con le rispettive provenienze. Il logo, il lucchetto, la finestra dei servizi e l'illustrazione del quiz sono disegni nostri.

## Strumenti di IA

Argomento, target, messaggio, struttura delle pagine e tecnologie sono scelte del gruppo. L'IA ci ha aiutato a realizzarle.

| Strumento | Per che cosa |
| --- | --- |
| Claude (Claude Code) | Codice e grafica delle pagine, testi, scelta delle immagini, ricerca sulle fonti ufficiali, README, guida al codice e scaletta |
| OpenCode con modello SubQ Savant | Prima struttura del sito e del README |

Prompt principali:

1. Creare lo scheletro di un sito multipagina in HTML, CSS e JavaScript.
2. Realizzare il menu a tre linee per il telefono e il foglio di stile.
3. Completare il sito seguendo la traccia e il nostro brief (`CLAUDE.md`), in HTML, CSS e JavaScript puri.
4. Controllare i contenuti sulle fonti ufficiali e aggiungere immagini libere, senza emoji.
5. Scrivere una guida che spieghi a tutto il gruppo funzioni e scelte.
6. Semplificare il codice togliendo i framework, così da poterlo spiegare con le competenze della classe.
7. Semplificare ancora HTML, CSS e JavaScript basandoci sugli esercizi fatti in laboratorio con il prof Arcidiacono (if, else if, else, operatori, `Number()`, `console.log`).
8. Rendere il README più chiaro, con badge, screenshot delle pagine e mappa del sito.
9. Adattare il sito al telefono con una sola media query, senza JavaScript.

---

<div align="center">
<sub>ID-Entità, Gruppo 2, classe 4Bi, ITI Marconi di Dalmine. Sito scolastico: non è un sito ufficiale e non chiede dati personali.</sub>
</div>
