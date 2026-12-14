# ID-Entità

> La tua identità digitale tra SPID, CIE, CNS e sicurezza online.

Progetto di Educazione Civica e TPSIT, ITI Marconi di Dalmine\
Gruppo 2, classe 4Bi: Mirko Gagu, Maxim Solonaru, Mattia Riva, Marco Nania, Henry Bertoletti.

**Sito online:** [mirkosio.github.io/id-entita-4bi-gruppo2](https://mirkosio.github.io/id-entita-4bi-gruppo2/)

## Le nostre scelte

| Scelta | Che cosa abbiamo deciso | Perché |
| --- | --- | --- |
| **Argomento** | L'identità digitale in Italia: SPID, CIE, CNS, i servizi che li usano e la sicurezza | Sono strumenti che tutti dovranno usare |
| **Target** | Chi usa SPID, CIE o CNS per la prima volta, soprattutto adulti e anziani | Sono le persone più esposte alle truffe e spesso senza nessuno che spieghi |
| **Messaggio chiave** | L'identità digitale è come la chiave di casa: va usata con consapevolezza e custodita con cura | È un paragone che capisce chiunque |
| **Tono** | Semplice e rassicurante, con esempi concreti | Chi ha paura di sbagliare rinuncia |
| **Azione finale** | Capire quale strumento serve e che cosa fare davanti a un messaggio sospetto | Il quiz controlla proprio questo |

Anche la grafica segue il target: testo grande, un carattere studiato per chi vede poco, contrasto alto e poche animazioni.

## Pagine

| File | Contenuto |
| --- | --- |
| `index.html` | Che cos'è l'identità digitale, vantaggi e rischi, da dove iniziare |
| `strumenti.html` | SPID, CIE e CNS: come si ottengono, tabella di confronto, novità |
| `servizi.html` | INPS, app IO, Fascicolo Sanitario e altri: che cosa fanno e come si entra |
| `sicurezza.html` | Simulazione di un SMS truffa, password, due passaggi, crittografia, impronta digitale |
| `quiz.html` | Cinque domande con spiegazioni e punteggio |
| `fonti.html` | Fonti consultate, crediti delle immagini, librerie |

## Funzionalità principali

- **Quiz:** controlla le risposte, spiega ogni domanda e calcola il punteggio.
- **Simulazione:** il visitatore sceglie come reagire a un SMS truffa e vede la conseguenza.
- **Menu per telefono:** il pulsante con le tre linee apre e chiude il menu.
- **Card interattive:** nella home una luce segue il mouse.

Il sito non salva e non chiede dati personali.

## Come è fatto

HTML, CSS e JavaScript in file separati, più alcune librerie caricate da Internet. Non serve installare nulla: basta aprire `index.html` con la connessione attiva.

| Libreria | Per che cosa la usiamo |
| --- | --- |
| Bootstrap 5 | Griglia, tabelle, pulsanti, domande che si aprono |
| Bulma 1 | Menu e piè di pagina |
| React 18 e React Bits | Le quattro card della home |
| Atkinson Hyperlegible | Carattere leggibile |

```
id-entita-4bi-gruppo2/
|-- index.html, strumenti.html, servizi.html
|-- sicurezza.html, quiz.html, fonti.html
|-- css/style.css
|-- js/main.js          menu
|-- js/quiz.js          quiz
|-- js/scenario.js      simulazione
|-- js/reactbits.js     card della home
|-- img/
|-- docs/traccia.md     consegna del docente
`-- docs/guida-codice.md
```

La [guida al codice](docs/guida-codice.md) spiega che cosa fanno ogni file, ogni funzione e ogni libreria. La consegna è in [docs/traccia.md](docs/traccia.md).

## Divisione del lavoro

| Componente | Ruolo | Di che cosa si occupa |
| --- | --- | --- |
| Mirko Gagu | Sviluppo full-stack con IA | Progettazione, codice e repository |
| Maxim Solonaru | Sviluppo full-stack con IA | Progettazione, codice e librerie |
| Mattia Riva | Ideazione | Supporto alle idee: messaggio, esempi e tono |
| Henry Bertoletti | Ricerca e fonti | Confronto dei testi con le fonti ufficiali |
| Marco Nania | Test del codice | Prova di link, menu e quiz su computer e telefono |

## Fonti

Tutte le pagine consultate, con i link precisi, sono in [fonti.html](fonti.html). Le principali:

- SPID: [spid.gov.it](https://www.spid.gov.it) e [agid.gov.it](https://www.agid.gov.it)
- CIE: [cartaidentita.interno.gov.it](https://www.cartaidentita.interno.gov.it)
- CNS: [Sistema Tessera Sanitaria](https://sistemats1.sanita.finanze.it/portale/it/modalita-di-accesso-con-ts_cns)
- Servizi: [inps.it](https://www.inps.it), [ioapp.it](https://ioapp.it), [agenziaentrate.gov.it](https://www.agenziaentrate.gov.it), [anagrafenazionale.interno.it](https://www.anagrafenazionale.interno.it), [fascicolosanitario.gov.it](https://www.fascicolosanitario.gov.it), [pagopa.gov.it](https://www.pagopa.gov.it)
- Sicurezza: [garanteprivacy.it](https://www.garanteprivacy.it), [cert-agid.gov.it](https://cert-agid.gov.it), [commissariatodips.it](https://www.commissariatodips.it)

Le immagini vengono da Wikimedia Commons, con licenza Creative Commons. Autori e licenze sono in `fonti.html`.

## Strumenti di IA

Argomento, target, messaggio, struttura delle pagine e librerie sono scelte del gruppo. L'IA ci ha aiutato a realizzarle.

| Strumento | Per che cosa |
| --- | --- |
| Claude (Claude Code) | Codice delle pagine, testi, ricerca sulle fonti ufficiali, README e guida al codice |
| OpenCode con modello SubQ Savant | Prima struttura del sito e del README |

Prompt principali:

1. Creare lo scheletro di un sito multipagina in HTML, CSS e JavaScript.
2. Realizzare il menu a tre linee per il telefono e il foglio di stile.
3. Completare il sito seguendo la traccia e il nostro brief (`CLAUDE.md`), con Bootstrap, Bulma e React Bits usati in modo semplice da spiegare.
4. Controllare i contenuti sulle fonti ufficiali e aggiungere immagini libere, senza emoji.
5. Scrivere una guida che spieghi a tutto il gruppo funzioni e framework.

## Prima della consegna

- [ ] Testi riletti e confrontati con le fonti (Bertoletti)
- [ ] Link, menu e quiz provati su computer e telefono (Nania)
- [ ] Guida al codice letta da tutti
- [ ] Repository accessibile al docente
- [ ] Esposizione provata a tempo, 10-15 minuti, con interventi di tutti
