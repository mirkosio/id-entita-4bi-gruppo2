# Guida al codice

Questa guida serve a noi del gruppo: spiega che cosa fa ogni parte del sito e come raccontarla al docente. Conviene leggerla tenendo aperti il file di cui parla e la pagina nel browser.

## Il sito in un minuto

- Sono sei pagine HTML collegate da un menu.
- Tutte usano lo stesso foglio di stile, `css/style.css`.
- Il JavaScript è diviso in quattro file piccoli, uno per funzione.
- Le librerie (Bootstrap, Bulma, React) si caricano da Internet con un link. Non c'è nulla da installare: si apre `index.html` con un doppio clic.
- Serve la connessione. Senza Internet i testi si leggono lo stesso, ma la grafica è molto più povera.

| File | Che cosa fa | Pagina |
| --- | --- | --- |
| `js/main.js` | Apre e chiude il menu sul telefono | Tutte |
| `js/quiz.js` | Controlla le risposte e calcola il punteggio | Quiz |
| `js/scenario.js` | Mostra la conseguenza della scelta davanti a un SMS truffa | Sicurezza |
| `js/reactbits.js` | Crea le quattro card con la luce che segue il mouse | Home |

## Le librerie

Una libreria è codice già scritto da altri che riusiamo. Un framework è una libreria più grande, che dà anche un metodo di lavoro.

### Bootstrap

**Che cosa fa:** offre classi CSS già pronte. Si scrive il nome della classe nell'HTML e l'elemento prende quello stile.

**Dove lo usiamo:**

- `container`: centra il contenuto e lascia i margini ai lati.
- `row` e `col-md-6`: la griglia. La riga è divisa in 12 parti, quindi `col-md-6` occupa metà riga. `md` vuol dire "da 768px in su": sul telefono le colonne vanno una sotto l'altra.
- `table`, `btn`, `form-check`: tabelle, pulsanti e risposte del quiz.
- `accordion`: le domande sulla crittografia che si aprono. Qui Bootstrap usa anche il suo JavaScript: l'attributo `data-bs-target="#risposta-1"` dice quale testo aprire.

**Da dire al docente:** "Ci evita di riscrivere griglia e tabelle e rende il sito adatto al telefono."

### Bulma

**Che cosa fa:** è simile a Bootstrap, ma contiene solo CSS, senza JavaScript.

**Dove lo usiamo:** menu in alto (`bulma-navbar`) e piè di pagina (`bulma-footer`).

**Perché le classi iniziano con `bulma-`:** Bootstrap e Bulma hanno classi con lo stesso nome, come `container`. Usiamo la versione di Bulma con il prefisso, così non si confondono.

**Perché usarlo per il menu:** Bulma disegna il pulsante con le tre linee ma non lo fa funzionare. Il comportamento lo abbiamo in `main.js`, e possiamo spiegarlo riga per riga.

**Da dire al docente:** "Bulma dà l'aspetto del menu, il nostro JavaScript lo apre e lo chiude."

### React e React Bits

**Che cosa fa React:** costruisce pezzi di pagina con JavaScript. Ogni pezzo si chiama componente ed è una funzione che restituisce HTML.

**Che cos'è React Bits:** una raccolta di componenti React già pronti. Ne usiamo uno, `SpotlightCard`.

**Perché conviene:** scriviamo la card una volta e la usiamo quattro volte con testi diversi.

**Da dire al docente:** "React ci serve solo per le card della home, il resto del sito è HTML normale."

### Atkinson Hyperlegible

È il carattere del sito, creato dal Braille Institute per chi vede poco. L'abbiamo scelto perché tra i nostri lettori ci sono persone anziane.

### Come si caricano

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/..." integrity="sha384-..." crossorigin="anonymous">
```

- L'indirizzo è un CDN, cioè un server che distribuisce librerie.
- `integrity` contiene l'hash del file: se qualcuno lo modificasse, il browser lo rifiuterebbe. È lo stesso concetto di hash che spieghiamo nella pagina Sicurezza.
- L'ordine conta: prima Bulma, poi Bootstrap, per ultimo `style.css`. A parità di precisione del selettore vince l'ultima regola letta.

## HTML

Ogni pagina ha la stessa struttura:

- `<header>` con il menu;
- `<main>` con il contenuto, diviso in `<section>`;
- `<footer>` con i dati del progetto.

Attributi da saper spiegare:

| Attributo | A che cosa serve |
| --- | --- |
| `alt` | Descrive l'immagine a chi non la vede |
| `aria-label` | Dà un nome a un pulsante che non contiene testo |
| `aria-expanded` | Dice ai lettori di schermo se il menu è aperto |
| `aria-current="page"` | Indica la pagina in cui ci troviamo; il CSS la sottolinea |
| `role="status"` | Fa leggere ad alta voce il risultato quando cambia |
| `data-bulma-theme="light"` | Obbliga Bulma a usare i colori chiari, anche se il dispositivo è in modalità scura |

## CSS

Il file `css/style.css` è diviso in parti numerate.

- **Variabili:** in `:root` ci sono i colori, per esempio `--blu`. Si usano con `var(--blu)`. Cambiando il valore lì, cambia tutto il sito.
- **Testo grande:** `font-size: 1.125rem` vale 18px, più dei 16px normali.
- **Flexbox:** mette in fila gli elementi, per esempio i pulsanti dello scenario (`.scelte`).
- **Grid:** dispone le quattro card in due colonne (`.griglia-card`).
- **Position:** nella home, sugli schermi larghi, il testo è `absolute` dentro una sezione `relative`, quindi si appoggia sopra la foto.
- **Media query:** `@media (min-width: 768px)` contiene le regole valide solo sugli schermi larghi. Prima si scrive lo stile per il telefono, poi si aggiungono le modifiche per il computer.
- **`prefers-reduced-motion`:** toglie le animazioni a chi lo ha chiesto nelle impostazioni del dispositivo.

Il menu passa dal pulsante ai link in riga a 1024px: è la misura decisa da Bulma.

## JavaScript

### `main.js`: il menu

1. `document.getElementById` trova il pulsante e il menu.
2. `addEventListener("click", apriChiudiMenu)` vuol dire: quando si clicca, esegui quella funzione.
3. La funzione controlla con `classList.contains` se il menu ha la classe `bulma-is-active`.
4. Se ce l'ha, la toglie e il menu si chiude. Altrimenti la aggiunge e il menu si apre.

Il JavaScript quindi non disegna nulla: aggiunge o toglie una classe, e il CSS fa il resto.

### `quiz.js`: il punteggio

**`controllaDomanda(idGiusta, idEsito, spiegazione)`** controlla una domanda.

- Guarda se la risposta corretta è selezionata, con `.checked`.
- Scrive la spiegazione sotto la domanda, con `textContent`.
- Restituisce `1` se è giusta e `0` se è sbagliata, con `return`.

**`calcolaPunteggio(evento)`** parte quando si preme "Controlla le risposte".

- `evento.preventDefault()` impedisce al browser di ricaricare la pagina, che è quello che farebbe normalmente con un modulo.
- Chiama `controllaDomanda` cinque volte e somma i risultati in `punteggio`.
- Con `if`, `else if` ed `else` sceglie il messaggio finale.

**`ricomincia()`** cancella spiegazioni e punteggio.

Se manca una risposta il quiz non parte: ci pensa l'attributo `required` nell'HTML, senza JavaScript.

Le risposte giuste si leggono nel codice, perché tutto il JavaScript arriva al browser. Per un quiz didattico va bene; per un esame vero i controlli andrebbero fatti su un server.

### `scenario.js`: l'SMS truffa

- Ci sono tre pulsanti e tre funzioni, una per scelta.
- Ogni funzione chiama `mostraEsito(testo, classeColore)`, che scrive il testo e sceglie il colore: verde se la scelta è giusta, rosso se è rischiosa.

### `reactbits.js`: le card

È la parte più nuova per noi. Bastano questi quattro punti:

1. **`React.createElement("h3", null, "Ciao")`** crea `<h3>Ciao</h3>`. I tre valori sono: il tag, gli attributi, il contenuto.
2. **`SpotlightCard(dati)`** è il componente. `dati` contiene il link, il titolo e il testo della card: `dati.titolo` vuol dire "il titolo dentro dati".
3. **`seguiMouse(evento)`** calcola dove si trova il mouse dentro la card e salva la posizione in due variabili CSS, `--mouse-x` e `--mouse-y`. Il CSS disegna una luce in quel punto.
4. **`React.useRef`** è un segnalibro: serve a ritrovare la card nella pagina per sapere dove si trova.

L'ultima parte controlla se React è stato caricato. Se manca, restano visibili i link scritti nell'HTML.

Di solito React si scrive in JSX, una sintassi che somiglia all'HTML. Il browser però non la capisce e servirebbe un programma per tradurla. Con `createElement` quel programma non serve.

## Domande che il docente potrebbe fare

**Perché due framework CSS?**
Per confrontarli. Bulma ha solo CSS, quindi il menu lo facciamo funzionare noi. Bootstrap ha anche il JavaScript e lo usiamo per le domande che si aprono. Per un sito così piccolo ne basterebbe uno.

**Che differenza c'è tra `textContent` e `innerHTML`?**
`textContent` scrive solo testo. `innerHTML` interpreta anche i tag, quindi è più rischioso se il testo arriva da un utente.

**Che differenza c'è tra `==` e `===`?**
`===` controlla che siano uguali sia il valore sia il tipo. `5 === "5"` è falso.

**Il sito raccoglie dati?**
No. Il quiz resta nel browser e non viene salvato né inviato. Le librerie arrivano però da un server esterno, jsDelivr, che come ogni server vede l'indirizzo IP di chi si collega.

**Perché gli script sono in fondo alla pagina?**
Perché il browser legge dall'alto in basso: quando arriva allo script, pulsanti e testi esistono già e `getElementById` li trova.

**Come avete controllato le informazioni?**
Sui siti ufficiali elencati nella pagina Fonti. Le opinioni e i servizi non ancora attivi sono segnalati nel testo.

## Prova da fare prima dell'esposizione

Ognuno apre un file che non ha scritto e prova a rispondere:

1. Che cosa succede quando si clicca sul menu?
2. Come fa il quiz ad arrivare al punteggio?
3. Come si cambia il colore blu di tutto il sito?
4. A che cosa servono Bootstrap, Bulma e React, in una frase ciascuno?
