# Guida al codice

Questa guida serve a noi del gruppo: spiega che cosa fa ogni parte del sito e come raccontarla al docente. Conviene leggerla tenendo aperti il file di cui parla e la pagina nel browser.

## Il sito in un minuto

- Sono sei pagine HTML collegate da un menu.
- Tutte usano lo stesso foglio di stile, `css/style.css`.
- Il JavaScript è diviso in cinque file piccoli, uno per funzione.
- Non ci sono framework né librerie: solo HTML, CSS e JavaScript.
- Il carattere Atkinson Hyperlegible è salvato nella cartella `fonts/`: il sito funziona anche senza Internet (se manca, usa Verdana).

| File | Che cosa fa | Pagina |
| --- | --- | --- |
| `js/servizi.js` | Mette in evidenza i servizi che accettano SPID, CIE o CNS | Servizi |
| `js/scenario.js` | Mostra la conseguenza della scelta davanti a un SMS truffa | Sicurezza |
| `js/serrature.js` | Apre o chiude la porta con due serrature | Sicurezza |
| `js/sicurezza.js` | Cursore della password e messaggio cifrato | Sicurezza |
| `js/quiz.js` | Controlla le risposte e calcola il punteggio | Quiz |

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
| `aria-label` | Dà un nome a una parte della pagina, per esempio al menu ("Menu principale") o ai filtri dei servizi |
| `aria-current="page"` | Indica la pagina in cui ci troviamo |
| `role="status"` | Fa leggere ad alta voce il risultato quando cambia |
| `loading="lazy"` | Carica l'immagine solo quando serve |

Le domande che si aprono usano `<details>` e `<summary>`: funzionano senza JavaScript.

## CSS

Il file `css/style.css` è diviso in parti numerate.

- **Colori scritti direttamente:** niente variabili CSS, ogni regola ha il suo colore, per esempio `#17475c` per il blu. È più semplice da leggere, ma per cambiare un colore in tutto il sito bisogna usare "Trova e sostituisci" nell'editor.
- **`@font-face`:** dice al browser dove trovare il file del carattere nella cartella `fonts/`. Ce ne sono due: testo normale e grassetto.
- **Testo grande:** `font-size: 1.125rem` vale 18px, più dei 16px normali.
- **Flexbox:** mette in fila gli elementi, per esempio i link del menu (`.navigazione`).
- **Grid:** dispone le card e i riquadri (`.griglia`, `.due-colonne`).
- **Position sticky:** tiene fermo in alto il menu mentre si scorre.
- **`object-fit: cover`:** riempie lo spazio con la foto senza deformarla, tagliando quello che avanza.
- **`:not()`:** vuol dire "non". La usiamo solo nel filtro dei servizi, per sbiadire le schede che non accettano lo strumento scelto.
- **Una media query per il telefono:** in fondo al file c'è `@media (max-width: 800px) { ... }`. Le regole dentro valgono solo se lo schermo è largo al massimo 800px: tutte le griglie diventano una colonna (`grid-template-columns: 1fr`), i titoli si rimpiccioliscono e il menu va a capo sotto il logo. Sul computer non cambia niente. Per provarla basta restringere la finestra del browser.

## JavaScript

### `quiz.js`: il punteggio

**`domandaRisposta(idA, idB, idC)`** guarda le tre risposte di una domanda con `.checked`. Con `||` ("oppure") basta che una sia selezionata: restituisce `1`, altrimenti `0`. Sommando i cinque risultati sappiamo a quante domande si è risposto: se sono meno di 5, un `alert` lo dice e `return` ferma la funzione.

**`controllaDomanda(idGiusta, idEsito, spiegazione)`** controlla una domanda.

- Guarda se la risposta corretta è selezionata, con `.checked`.
- Scrive la spiegazione sotto la domanda, con `textContent`.
- Restituisce `1` se è giusta e `0` se è sbagliata, con `return`.

**`calcolaPunteggio()`** parte con il `click` sul pulsante "Controlla le risposte".

- Chiama `controllaDomanda` cinque volte e somma i risultati in `punteggio`.
- Con `if`, `else if` ed `else` sceglie il messaggio finale: è lo stesso schema dell'esercizio del voto (`>= 9` ottimo, `>= 7` buono...).
- Con `console.log` scrive il punteggio anche nella console del browser (tasto F12): utile per farlo vedere durante l'esposizione.

**"Ricomincia"** non usa JavaScript: è un link alla stessa pagina (`href="quiz.html"`). La pagina si ricarica e risposte, spiegazioni e punteggio spariscono.

Sotto il quiz c'è la sezione "Da ricordare", in solo HTML: il messaggio chiave e le tre regole finali.

### `scenario.js`: l'SMS truffa

- Ci sono tre pulsanti e tre funzioni, una per scelta.
- Ogni funzione chiama `mostraEsito(testo, classeColore)`, che scrive il testo e sceglie il colore: verde se la scelta è giusta, rosso se è rischiosa.
- `mostraEsito` aggiunge anche la classe `svelato` al messaggio. Il CSS allora colora i tre segnali e mostra i numeri 1, 2 e 3.

### `serrature.js`: la porta con due serrature

- Due caselle: il ladro ha la password, il ladro ha il codice.
- `if (haPassword.checked && haCodice.checked)`: `&&` vuol dire "e". La porta si apre solo se sono veri tutti e due.
- È proprio la verifica in due passaggi: una sola chiave non basta.

### `servizi.js`: il filtro

- Quattro filtri (input radio) e una sola funzione, `filtra()`, che parte quando se ne sceglie uno.
- Con `if / else if / else` e `.checked` guarda quale filtro è spuntato, poi cambia la classe della griglia (per esempio in `griglia mostra-cns`) e la frase sotto.
- Il resto lo fa il CSS: `.mostra-cns .servizio:not(.accetta-cns)` vuol dire "le schede che non accettano la CNS", e le sbiadisce.

### `sicurezza.js`: password e messaggio cifrato

- Il cursore è un `<input type="range">`. A ogni movimento (`input`) si legge `Number(cursore.value)`.
- Nessuno scrive una password vera: si sceglie solo un numero.
- Un `if / else if / else` sceglie il messaggio e il colore in base alla lunghezza.
- Per il messaggio cifrato c'è una variabile `inChiaro` che vale `true` o `false`: il pulsante la cambia e un `if/else` sceglie il testo da mostrare.

### Le poche cose che non abbiamo fatto in classe

Tutto il resto usa variabili, `if/else`, funzioni con parametri e `return`, `getElementById`, `textContent`, `classList`, `addEventListener` e `.checked`. Queste sono le uniche eccezioni, ognuna in una riga:

| Dove | Cosa | Come spiegarlo |
| --- | --- | --- |
| `quiz.js`, `servizi.js`, `scenario.js`, `sicurezza.js` | `className = "..."` | Come `classList`, ma sostituisce tutte le classi in una volta. |
| `sicurezza.js` | `Number(cursore.value)` | Il valore di un input è testo ("12"): lo trasforma nel numero 12. Come `Number(prompt(...))` negli esercizi. |

Gli eventi usati sono tre: `click` (pulsante), `change` (casella o filtro scelto) e `input` (cursore che si muove).

### Collegamento con la lezione del 13 novembre (script13-11.js)

Nel file del prof Arcidiacono abbiamo fatto `let`, `Number(prompt(...))`, `console.log`, `alert`, gli operatori (`>=`, `===`, `!==`), `if / else if / else` e le condizioni con `&&` e `||`. Nel sito li ritroviamo così:

| Nella lezione | Nel sito |
| --- | --- |
| `if (voto >= 9) ... else if (voto >= 7) ... else` | Messaggio finale del quiz e consiglio della password |
| `if (eta >= 18 && biglietto === "si")` | La porta si apre solo con password **e** codice (`&&`) |
| `||` ("oppure") e `alert(...)` | Il quiz controlla che ogni domanda abbia una risposta e, se ne manca una, avvisa con `alert` |
| `Number(prompt(...))` | `Number(cursore.value)` nel cursore della password |
| `console.log(...)` | Il punteggio del quiz scritto nella console |
| `===` | `punteggio === 5` nel quiz |

La differenza è che nel sito i dati non arrivano da `prompt` ma dalla pagina (`getElementById` e `.checked`), e il risultato non va in un `alert` ma nel testo della pagina (`textContent`).

## Domande che il docente potrebbe fare

**Perché niente framework?**
Erano stati provati, ma per spiegarli servivano concetti che non abbiamo ancora fatto. Li abbiamo tolti: ora tutto il codice usa cose che sappiamo raccontare. Il docente permette i framework se il gruppo sa spiegarli, ma non è obbligatorio usarli.

**Che differenza c'è tra `textContent` e `innerHTML`?**
`textContent` scrive solo testo. `innerHTML` interpreta anche i tag, quindi è più rischioso se il testo arriva da un utente.

**Che differenza c'è tra `==` e `===`?**
`==` confronta solo il valore, `===` anche il tipo: `5 == "5"` è vero, `5 === "5"` è falso. Nel quiz usiamo `===`, come nell'esempio `10 === "10"` della lezione: `punteggio` è sempre un numero.

**Che cosa succede senza Internet?**
Nulla: il carattere è nella cartella `fonts/`, e CSS e JavaScript sono nel repository. Il sito funziona anche offline.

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

1. Che cosa succede quando si sposta il cursore della password?
2. Come fa il quiz ad arrivare al punteggio?
3. Dove è scritto il colore blu del sito, e come lo cambieresti dappertutto?
4. Che cosa fa il filtro dei servizi, e chi sbiadisce le schede?
5. Quando si apre la porta con due serrature, e quale riga di codice lo decide?
6. Che cosa succede al messaggio cifrato quando si clicca il pulsante?
