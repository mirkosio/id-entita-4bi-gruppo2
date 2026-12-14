# Guida al codice

Questa guida serve a noi del gruppo: spiega che cosa fa ogni parte del sito e come raccontarla al docente. Conviene leggerla tenendo aperti il file di cui parla e la pagina nel browser.

## Il sito in un minuto

- Sono sei pagine HTML collegate da un menu.
- Tutte usano lo stesso foglio di stile, `css/style.css`.
- Il JavaScript è diviso in sei file piccoli, uno per funzione.
- Non ci sono framework né librerie: solo HTML, CSS e JavaScript.
- L'unica risorsa esterna è il carattere Atkinson Hyperlegible, caricato da Internet. Se manca, il sito usa Verdana e resta leggibile.

| File | Che cosa fa | Pagina |
| --- | --- | --- |
| `js/main.js` | Apre e chiude il menu sugli schermi stretti | Tutte |
| `js/servizi.js` | Mette in evidenza i servizi che accettano SPID, CIE o CNS | Servizi |
| `js/scenario.js` | Mostra la conseguenza della scelta davanti a un SMS truffa | Sicurezza |
| `js/serrature.js` | Apre o chiude la porta con due serrature | Sicurezza |
| `js/sicurezza.js` | Cursore della password e messaggio cifrato | Sicurezza |
| `js/quiz.js` | Allunga la barra, controlla le risposte e calcola il punteggio | Quiz |

**Chi studia che cosa:** nessuno deve sapere tutto a memoria. Ognuno impara bene la parte che presenta (vedi la [scaletta](scaletta-esposizione.md)) e sa dire in una frase che cosa fanno le altre.

## HTML

Ogni pagina ha la stessa struttura:

- `<header>` con il logo e il menu;
- `<main>` con il contenuto, diviso in `<section>`;
- `<footer>` con i dati del progetto.

Il menu e il footer sono ripetuti in ogni pagina: una modifica va fatta in tutte e sei.

Attributi da saper spiegare:

| Attributo | A che cosa serve |
| --- | --- |
| `alt` | Descrive l'immagine a chi non la vede |
| `aria-label` | Dà un nome a un pulsante che non contiene testo chiaro |
| `aria-expanded` | Dice ai lettori di schermo se il menu è aperto |
| `aria-current="page"` | Indica la pagina in cui ci troviamo |
| `role="status"` | Fa leggere ad alta voce il risultato quando cambia |
| `loading="lazy"` | Carica l'immagine solo quando serve |

Le domande che si aprono usano `<details>` e `<summary>`: funzionano senza JavaScript.

## CSS

Il file `css/style.css` è diviso in parti numerate.

- **Variabili:** in `:root` ci sono i colori, per esempio `--blu`. Si usano con `var(--blu)`. Cambiando il valore lì, cambia tutto il sito.
- **Testo grande:** `font-size: 1.125rem` vale 18px, più dei 16px normali.
- **Flexbox:** mette in fila gli elementi, per esempio i link del menu (`.navigazione`).
- **Grid:** dispone le card e i riquadri (`.griglia`, `.due-colonne`).
- **Position sticky:** tiene fermo in alto il menu mentre si scorre. Lo stesso vale per la barra del quiz.
- **`clip-path`:** ritaglia un elemento seguendo una forma. Nella home ritaglia la foto della porta a forma di serratura. La forma è un disegno SVG scritto in `index.html`. Per fare il bordo giallo la stessa forma è usata due volte, una un po' più grande dell'altra.
- **`object-fit: cover`:** riempie lo spazio con la foto senza deformarla, tagliando quello che avanza.
- **Margine negativo:** il riquadro di Teresa ha `margin: -4rem auto 0`, quindi sale e si appoggia sopra la foto.
- **`:has()`:** seleziona un elemento che contiene qualcosa. La usiamo per colorare il filtro scelto (`.filtro:has(input:checked)`) e la risposta selezionata nel quiz.
- **Media query:** `@media (min-width: 768px)` contiene le regole valide solo sugli schermi larghi. Prima si scrive lo stile per il telefono, poi si aggiungono le modifiche per il computer.
- **`prefers-reduced-motion`:** toglie le animazioni a chi lo ha chiesto nelle impostazioni del dispositivo.

Il menu passa al pulsante "Menu" sotto i 900px: è la misura scritta nella media query.

## JavaScript

### `main.js`: il menu

1. `document.getElementById` trova il pulsante e il menu.
2. `addEventListener("click", apriChiudiMenu)` vuol dire: quando si clicca, esegui quella funzione.
3. La funzione controlla con `classList.contains` se il menu ha la classe `aperto`.
4. Se ce l'ha, la toglie e il menu si chiude. Altrimenti la aggiunge e il menu si apre.
5. `setAttribute("aria-expanded", ...)` aggiorna l'informazione per i lettori di schermo.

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

### `scenario.js`: l'SMS truffa

- Ci sono tre pulsanti e tre funzioni, una per scelta.
- Ogni funzione chiama `mostraEsito(testo, classeColore)`, che scrive il testo e sceglie il colore: verde se la scelta è giusta, rosso se è rischiosa.
- `mostraEsito` aggiunge anche la classe `svelato` al messaggio. Il CSS allora colora i tre segnali e mostra i numeri 1, 2 e 3.

### `serrature.js`: la porta con due serrature

- Due caselle: il ladro ha la password, il ladro ha il codice.
- `if (haPassword.checked && haCodice.checked)`: `&&` vuol dire "e". La porta si apre solo se sono veri tutti e due.
- È proprio la verifica in due passaggi: una sola chiave non basta.

### `servizi.js`: il filtro

- Quattro pulsanti e quattro funzioni. Ognuna chiama `filtra(classe, testo)`.
- `filtra` cambia la classe della griglia, per esempio in `mostra-cns`.
- Il resto lo fa il CSS: `.mostra-cns .servizio:not(.accetta-cns)` vuol dire "le schede che non accettano la CNS", e le sbiadisce.

### `sicurezza.js`: password e messaggio cifrato

- Il cursore è un `<input type="range">`. A ogni movimento (`input`) si legge `Number(cursore.value)`.
- `"*".repeat(lunghezza)` scrive tanti asterischi quanti sono i caratteri. Nessuno scrive una password vera.
- Un `if / else if / else` sceglie il messaggio e il colore in base alla lunghezza.
- Per il messaggio cifrato c'è una variabile `inChiaro` che vale `true` o `false`: il pulsante la cambia e un `if/else` sceglie il testo da mostrare.

## Domande che il docente potrebbe fare

**Perché niente framework?**
Erano stati provati, ma per spiegarli servivano concetti che non abbiamo ancora fatto. Li abbiamo tolti: ora tutto il codice usa cose che sappiamo raccontare. Il docente permette i framework se il gruppo sa spiegarli, ma non è obbligatorio usarli.

**Che differenza c'è tra `textContent` e `innerHTML`?**
`textContent` scrive solo testo. `innerHTML` interpreta anche i tag, quindi è più rischioso se il testo arriva da un utente.

**Che differenza c'è tra `==` e `===`?**
`===` controlla che siano uguali sia il valore sia il tipo. `5 === "5"` è falso.

**Che cosa succede senza Internet?**
Si perde solo il carattere Atkinson: il resto, CSS e JavaScript compresi, è nel repository. Il sito resta leggibile con Verdana.

**Il cursore della password è pericoloso?**
No. Non c'è nessun campo in cui scrivere: si sceglie solo un numero da 4 a 20.

**Il sito raccoglie dati?**
No. Il quiz resta nel browser e non viene salvato né inviato.

**Perché gli script sono in fondo alla pagina?**
Perché il browser legge dall'alto in basso: quando arriva allo script, pulsanti e testi esistono già e `getElementById` li trova.

**Come avete controllato le informazioni?**
Sui siti ufficiali elencati nella pagina Fonti. Le opinioni e i servizi non ancora attivi sono segnalati nel testo.

## Prova da fare prima dell'esposizione

Ognuno apre un file che non ha scritto e prova a rispondere:

1. Che cosa succede quando si clicca sul menu?
2. Come fa il quiz ad arrivare al punteggio?
3. Come si cambia il colore blu di tutto il sito?
4. Che cosa fa il filtro dei servizi, e chi sbiadisce le schede?
5. Quando si apre la porta con due serrature, e quale riga di codice lo decide?
6. Che cosa succede al messaggio cifrato quando si clicca il pulsante?
