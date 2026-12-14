# Guida al codice

Questa guida serve a noi del gruppo: spiega che cosa fa ogni parte del sito e come raccontarla al docente. Conviene leggerla tenendo aperti il file di cui parla e la pagina nel browser.

## Il sito in un minuto

- Sono sei pagine HTML collegate da un menu.
- Tutte usano lo stesso foglio di stile, `css/style.css`.
- Il JavaScript è diviso in sette file piccoli, uno per funzione.
- Le librerie (Bootstrap, Bulma, React) si caricano da Internet con un link. Non c'è nulla da installare: si apre `index.html` con un doppio clic.
- Serve la connessione. Senza Internet i testi si leggono lo stesso, ma la grafica è molto più povera.

| File | Che cosa fa | Pagina |
| --- | --- | --- |
| `js/main.js` | Apre e chiude il menu sul telefono | Tutte |
| `js/reactbits.js` | Contiene i cinque componenti React | Home, Strumenti, Servizi, Sicurezza |
| `js/strumenti.js` | Apre la scheda giusta quando si arriva da un link | Strumenti |
| `js/servizi.js` | Mette in evidenza i servizi che accettano SPID, CIE o CNS | Servizi |
| `js/scenario.js` | Mostra la conseguenza della scelta davanti a un SMS truffa | Sicurezza |
| `js/serrature.js` | Apre o chiude la porta con due serrature | Sicurezza |
| `js/quiz.js` | Allunga la barra, controlla le risposte e calcola il punteggio | Quiz |

**Chi studia che cosa:** nessuno deve sapere tutto a memoria. Ognuno impara bene la parte che presenta (vedi la [scaletta](scaletta-esposizione.md)) e sa dire in una frase che cosa fanno le altre.

## Le librerie

Una libreria è codice già scritto da altri che riusiamo. Un framework è una libreria più grande, che dà anche un metodo di lavoro.

### Bootstrap

**Che cosa fa:** offre classi CSS già pronte. Si scrive il nome della classe nell'HTML e l'elemento prende quello stile.

**Dove lo usiamo:**

- `container`: centra il contenuto e lascia i margini ai lati.
- `row` e `col-md-6`: la griglia. La riga è divisa in 12 parti, quindi `col-md-6` occupa metà riga. `md` vuol dire "da 768px in su": sul telefono le colonne vanno una sotto l'altra.
- `g-4`: lo spazio tra le colonne.
- `table`, `btn`, `form-check`, `form-switch`: tabelle, pulsanti, risposte del quiz, interruttori.
- `progress`: la barra del quiz.
- **Schede** (`data-bs-toggle="tab"`): in Home e in Strumenti un pulsante mostra un riquadro e nasconde gli altri. `data-bs-target="#cie"` dice quale riquadro aprire.
- **Domande a comparsa** (`accordion`): funzionano allo stesso modo, con `data-bs-target="#risposta-1"`.
- **Bootstrap Icons:** le icone. `<i class="bi bi-phone"></i>` disegna un telefono. Sono caratteri di un font, quindi si colorano e si ingrandiscono come il testo.

Schede e domande funzionano grazie al JavaScript di Bootstrap: noi scriviamo solo gli attributi nell'HTML.

**Da dire al docente:** "Ci evita di riscrivere griglia e tabelle e rende il sito adatto al telefono."

### Bulma

**Che cosa fa:** è simile a Bootstrap, ma contiene solo CSS, senza JavaScript.

**Dove lo usiamo:** menu in alto (`bulma-navbar`), piè di pagina (`bulma-footer`) ed etichette SPID, CIE e CNS nella pagina Servizi (`bulma-tag`).

**Perché le classi iniziano con `bulma-`:** Bootstrap e Bulma hanno classi con lo stesso nome, come `container`. Usiamo la versione di Bulma con il prefisso, così non si confondono.

**Perché usarlo per il menu:** Bulma disegna il pulsante con le tre linee ma non lo fa funzionare. Il comportamento lo abbiamo in `main.js`, e possiamo spiegarlo riga per riga.

**Da dire al docente:** "Bulma dà l'aspetto del menu, il nostro JavaScript lo apre e lo chiude."

### React e React Bits

**Che cosa fa React:** costruisce pezzi di pagina con JavaScript. Ogni pezzo si chiama componente ed è una funzione che restituisce HTML.

**Che cos'è React Bits:** una raccolta di componenti React animati. Gli originali sono lunghi centinaia di righe. Noi abbiamo preso l'idea e scritto versioni corte, che sappiamo spiegare.

**Dove lo usiamo:**

| Componente | Che cosa fa | Pagina |
| --- | --- | --- |
| `SpotlightCard` | Una luce segue il mouse sulla card | Home |
| `TiltedCard` | La carta d'identità si inclina con il mouse | Strumenti |
| `Stepper` | Mostra una procedura un passo alla volta | Servizi |
| `CursorePassword` | Un cursore sceglie la lunghezza della password (idea di `ElasticSlider`) | Sicurezza |
| `DecryptedText` | Un messaggio cifrato si decifra lettera per lettera | Sicurezza |

**Perché conviene:** un componente si scrive una volta e si riusa, come la card della home usata quattro volte. Inoltre React ridisegna da solo il pezzo di pagina quando un valore cambia.

**Da dire al docente:** "Usiamo React solo per cinque pezzi interattivi, il resto del sito è HTML normale."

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
- **Flexbox:** mette in fila gli elementi, per esempio icona e testo negli elenchi (`.elenco-icone li`).
- **Grid:** dispone le quattro card (`.griglia-card`) e i gradini della CIE (`.gradini`).
- **Position:** `sticky` tiene fermo in alto il menu mentre si scorre. Lo stesso vale per la barra del quiz.
- **`clip-path`:** ritaglia un elemento seguendo una forma. Nella home ritaglia la foto della porta a forma di serratura. La forma è un disegno SVG scritto in `index.html`: un cerchio e un trapezio. Per fare il bordo giallo la stessa forma è usata due volte, una un po' più grande dell'altra.
- **`object-fit: cover`:** riempie lo spazio con la foto senza deformarla, tagliando quello che avanza.
- **Margine negativo:** il riquadro di Teresa ha `margin: -4rem auto 0`, quindi sale e si appoggia sopra la foto.
- **`@keyframes`:** descrive un'animazione, dallo stato iniziale (`from`) a quello finale (`to`). La usiamo per la serratura che si apre e per i riquadri che compaiono.
- **`animation-timeline: view()`:** lega l'animazione allo scorrimento, così i riquadri (`.comparsa`) salgono mentre entrano nello schermo. È una novità del CSS: `@supports` controlla se il browser la conosce. Se non la conosce, i riquadri sono fermi e visibili.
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

**`aggiornaBarra()`** parte a ogni risposta. `document.querySelectorAll("#modulo-quiz input:checked").length` conta le risposte selezionate. Le domande sono 5, quindi ognuna allunga la barra del 20%.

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
- `mostraEsito` aggiunge anche la classe `svelato` al messaggio. Il CSS allora colora i tre segnali e mostra i numeri 1, 2 e 3.

### `serrature.js`: la porta con due serrature

- Due interruttori: il ladro ha la password, il ladro ha il codice.
- `if (haPassword.checked && haCodice.checked)`: `&&` vuol dire "e". La porta si apre solo se sono veri tutti e due.
- È proprio la verifica in due passaggi: una sola chiave non basta.

### `servizi.js`: il filtro

- Quattro pulsanti e quattro funzioni. Ognuna chiama `filtra(classe, testo)`.
- `filtra` cambia la classe della griglia, per esempio in `mostra-cns`.
- Il resto lo fa il CSS: `.mostra-cns .servizio:not(.accetta-cns)` vuol dire "le schede che non accettano la CNS", e le sbiadisce.

### `strumenti.js`: arrivare alla scheda giusta

- Dalla home si arriva con un indirizzo come `strumenti.html#cie`. `location.hash` contiene `#cie`.
- `slice(1)` toglie il cancelletto e resta `cie`. Il codice cerca il pulsante `apri-cie` e lo fa cliccare con `.click()`: è Bootstrap ad aprire la scheda, come se avessi cliccato tu.

### `reactbits.js`: i componenti React

È la parte più nuova per noi. Le idee da sapere sono tre:

1. **Un componente è una funzione** che restituisce un pezzo di pagina. `dati` contiene i valori che gli passiamo: `dati.titolo` vuol dire "il titolo dentro dati".
2. **`React.createElement("h3", null, "Ciao")`** crea `<h3>Ciao</h3>`. I tre valori sono: il tag, gli attributi, il contenuto.
3. **`React.useState(1)`** è la memoria del componente. Restituisce due cose: il valore e la funzione per cambiarlo. Scriviamo `let [passo, setPasso] = React.useState(1)`. Quando chiamiamo `setPasso(2)`, React ridisegna il componente con il nuovo valore.

I cinque componenti:

- **`SpotlightCard`:** `seguiMouse` calcola dove si trova il mouse dentro la card e salva la posizione in due variabili CSS, `--mouse-x` e `--mouse-y`. Il CSS disegna la luce in quel punto.
- **`TiltedCard`:** React mostra solo la foto. L'inclinazione è tutta CSS: al passaggio del mouse la tessera ruota con `rotateX` e `rotateY`.
- **`Stepper`:** `passo` vale da 1 a 4. Con `if` ed `else if` si sceglie il testo. "Avanti" fa `setPasso(passo + 1)`, "Indietro" fa `setPasso(passo - 1)`.
- **`CursorePassword`:** `lunghezza` cambia quando si sposta il cursore. `"*".repeat(lunghezza)` scrive tanti asterischi quanti sono i caratteri. Nessuno scrive una password vera.
- **`DecryptedText`:** `inChiaro` è una memoria che vale `true` o `false`. Il pulsante la cambia: se è vera si legge il messaggio in chiaro, altrimenti quello cifrato. Un `if/else` sceglie testo ed etichetta.

**`mostra(id, componente, dati)`** cerca nella pagina il contenitore con quell'id e ci mette il componente. Se siamo in un'altra pagina il contenitore non c'è e non succede nulla. Se React non si carica, restano i testi scritti nell'HTML.

Il messaggio cifrato usa il **cifrario di Cesare**: ogni lettera è spostata di tre posti, quindi A diventa D e C diventa F. È facile da scoprire, perché basta provare tutti gli spostamenti possibili.

Di solito React si scrive in JSX, una sintassi che somiglia all'HTML. Il browser però non la capisce e servirebbe un programma per tradurla. Con `createElement` quel programma non serve.

## Domande che il docente potrebbe fare

**Perché due framework CSS?**
Per confrontarli. Bulma ha solo CSS, quindi il menu lo facciamo funzionare noi. Bootstrap ha anche il JavaScript e lo usiamo per le domande che si aprono. Per un sito così piccolo ne basterebbe uno.

**Che differenza c'è tra `textContent` e `innerHTML`?**
`textContent` scrive solo testo. `innerHTML` interpreta anche i tag, quindi è più rischioso se il testo arriva da un utente.

**Che differenza c'è tra `==` e `===`?**
`===` controlla che siano uguali sia il valore sia il tipo. `5 === "5"` è falso.

**Il cursore della password è pericoloso?**
No. Non c'è nessun campo in cui scrivere: si sceglie solo un numero da 4 a 20.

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
5. Quando si apre la porta con due serrature, e quale riga di codice lo decide?
6. Che cosa fa `useState` nello `Stepper`?
