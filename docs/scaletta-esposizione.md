# Scaletta dell'esposizione

Durata: 13 minuti, più le domande. La traccia ne chiede 10-15, quindi restano 2 minuti di margine.

Qui ci sono i punti da toccare, non un testo da leggere. Ognuno li racconta con parole sue, con il sito aperto sullo schermo.

| Ordine | Chi | Parte | Pagina da mostrare | Tempo | Da minuto a minuto |
| --- | --- | --- | --- | --- | --- |
| 1 | Riva | Argomento, target, vantaggi e rischi | Home | 2:30 | 0:00 - 2:30 |
| 2 | Bertoletti | SPID, CIE, CNS, servizi e fonti | Strumenti, Servizi, Fonti | 2:30 | 2:30 - 5:00 |
| 3 | Nania | Truffe e comportamenti sicuri | Sicurezza | 3:00 | 5:00 - 8:00 |
| 4 | Solonaru | Grafica e codice | Home, poi Strumenti | 2:30 | 8:00 - 10:30 |
| 5 | Gagu | Quiz, lavoro di gruppo, IA e chiusura | Quiz, poi README | 2:30 | 10:30 - 13:00 |

Chi ha appena parlato passa al computer e cambia pagina per chi parla dopo. Così chi espone guarda la classe e non lo schermo.

## 1. Riva: perché questo sito (2:30)

**Mostra:** la home, fermandosi sul titolo "La tua identità digitale è come la chiave di casa", su Teresa e poi su "Vantaggi e rischi".

- **Argomento:** l'identità digitale, cioè come dimostri a un sito che sei davvero tu.
- **Target:** chi usa SPID, CIE o CNS per la prima volta, soprattutto adulti e anziani.
- **Messaggio chiave:** è come la chiave di casa, va usata con consapevolezza e custodita con cura.
- **Perché la chiave:** tutti sanno che cos'è, e fa capire sia l'utilità sia il pericolo.
- **Esempio:** Teresa, 71 anni, controlla la pensione dalla cucina invece di fare la fila. È un personaggio inventato.
- **Due vantaggi:** niente spostamenti, un solo accesso per tanti servizi.
- **Due rischi:** messaggi truffa, persone senza smartphone che restano escluse.

**Passaggio:** "Le chiavi però sono tre, e Henry vi spiega in che cosa sono diverse."

**Domande possibili**

- *Perché proprio gli anziani?* Spesso sono costretti a usare questi strumenti senza che nessuno li spieghi.
- *I rischi superano i vantaggi?* Secondo noi no, se si impara a proteggersi. È un'opinione, e nel sito lo scriviamo.

## 2. Bertoletti: gli strumenti e le fonti (2:30)

**Mostra:** le tre schede in Strumenti, poi il filtro in Servizi (cliccare CNS: l'app IO si sbiadisce), infine la pagina Fonti.

- **SPID:** nome utente, password e codice. Si chiede a un gestore autorizzato da AgID.
- **CIE:** la carta d'identità con il chip. Costa 16,79 euro più eventuali diritti del Comune, e l'identità digitale è compresa.
- **CNS:** una tessera con chip, spesso la tessera sanitaria. Servono un lettore e il PIN.
- **Servizi:** INPS e Agenzia delle Entrate accettano tutti e tre, l'app IO solo SPID e CIE.
- **Fonti:** siti ufficiali, consultati il 14 dicembre 2026. I link sono nella pagina Fonti.
- **Fatti e opinioni:** il costo della CIE è un fatto, consigliarla a chi parte da zero è una nostra opinione. I servizi solo annunciati sono in una parte separata.

**Passaggio:** "Avere la chiave non basta, bisogna anche non farsela rubare. Ne parla Marco."

**Domande possibili**

- *SPID è gratuito?* Usarlo per entrare nei servizi sì. Alcuni gestori però fanno pagare il riconoscimento o un canone.
- *Che cos'è IT-Wallet?* Il portafoglio digitale nell'app IO, con documenti come patente e tessera sanitaria. È aperto a tutti dal 4 dicembre 2026 e richiede la CIE.

## 3. Nania: difendersi dalle truffe (3:00)

**Mostra:** la simulazione dell'SMS in Sicurezza, poi la porta con due serrature.

- Leggere l'SMS ad alta voce e chiedere alla classe: "Voi che cosa fareste?"
- Cliccare prima la risposta sbagliata, "Apro il link", e poi quella giusta, "Apro io il sito dell'INPS".
- **Tre segnali:** dopo la risposta si accendono nell'SMS. Sono la richiesta di dati, la fretta e il link.
- **Che cosa può succedere:** con i documenti rubati un truffatore può provare ad attivare uno SPID a nome tuo e cambiare l'IBAN della pensione. Lo segnala il CERT-AGID.
- **Tre abitudini:** password lunga e diversa per ogni account, verifica in due passaggi, codice mai comunicato a nessuno.
- **Porta con due serrature:** accendere prima solo la password, poi anche il codice. La porta si apre solo con tutti e due.
- **Codice, in breve:** in `serrature.js` la riga importante è `if (haPassword.checked && haCodice.checked)`. `&&` vuol dire "e".

**Passaggio:** "Questa simulazione è fatta in JavaScript. Maxim vi mostra come è costruito il resto."

**Domande possibili**

- *Il lucchetto vuol dire che il sito è sicuro?* No. Dice che la connessione è cifrata, non che il proprietario sia onesto.
- *Che cosa fa chi è già caduto nella truffa?* Cambia la password, avvisa il gestore SPID e la banca, segnala alla Polizia Postale.

## 4. Solonaru: come è fatto il sito (2:30)

**Mostra:** la home, poi la pagina Strumenti.

- **Scelte grafiche:** il titolo della home riprende il messaggio della chiave di casa. Testo a 18px, carattere studiato per chi vede poco, contrasto alto.
- **Tre linguaggi:** HTML per la struttura, CSS per l'aspetto, JavaScript per le interazioni.
- **Niente framework:** li avevamo provati, ma per spiegarli servivano concetti non ancora fatti in classe. Così il codice è tutto nostro e spiegabile.
- **Le domande che si aprono:** usano il tag `<details>` dell'HTML, senza una riga di JavaScript.
- **Il CSS:** colori scritti direttamente, flexbox per il menu, grid per le card. Una sola media query adatta il sito al telefono: restringere la finestra del browser davanti alla classe per farlo vedere.

**Passaggio:** "Vediamo se siete stati attenti: Mirko vi fa il quiz."

**Domande possibili**

- *Perché avete tolto le librerie?* Perché ogni riga deve essere spiegabile da noi: meno cose, più sicurezza all'esposizione.
- *Perché non avete usato le variabili CSS?* Per tenere il foglio di stile più semplice da leggere: ogni regola ha il suo colore scritto lì. Il prezzo è che per cambiare un colore ovunque serve "Trova e sostituisci".
- *Che differenza c'è tra HTML, CSS e JavaScript?* HTML è la struttura, CSS l'aspetto, JavaScript il comportamento.

## 5. Gagu: quiz, lavoro di gruppo e chiusura (2:30)

**Mostra:** il quiz, poi il README su GitHub.

- Compilare il quiz prima, lasciando da fare con la classe solo le domande 2 (lucchetto) e 4 (CNS). Si risponde per alzata di mano.
- **Codice:** se manca una risposta, un `alert` lo dice e il quiz si ferma (come negli esercizi del 13 novembre). `controllaDomanda` restituisce 1 se la risposta è giusta e 0 se è sbagliata. `calcolaPunteggio` somma i cinque risultati e sceglie il messaggio con `if`, `else if` ed `else`. Premendo F12 si vede il punteggio anche nella console.
- **Da ricordare:** sotto il quiz ci sono le tre regole finali. Sono l'azione che vogliamo dal visitatore.
- **Lavoro di gruppo:** mostrare la tabella del README. Ognuno dice in una frase che cosa ha fatto davvero.
- **IA:** abbiamo usato Claude e OpenCode per codice, testi e ricerca delle fonti. Argomento, target, messaggio, struttura e tecnologie li abbiamo scelti noi. Strumenti e prompt sono dichiarati nel README.
- **Chiusura:** "Se vi resta una cosa sola, è questa: la vostra identità digitale è come la chiave di casa. Usatela, ma non datela a nessuno."

**Domande possibili**

- *Il sito salva le risposte?* No, il quiz resta nel browser.
- *Che cosa avreste fatto senza IA?* Rispondere con sincerità: è una riflessione personale.

## Controllo con la traccia

| Punto richiesto | Chi lo copre |
| --- | --- |
| Argomento, target e messaggio chiave | Riva |
| Concetti principali, vantaggi e rischi | Riva, Bertoletti |
| Esempi concreti e comportamenti responsabili | Riva, Nania |
| Mostrare il sito e motivare le scelte | Riva, Solonaru |
| Dimostrare il JavaScript e spiegare le scelte tecniche | Nania, Solonaru, Gagu |
| Divisione del lavoro e uso dell'IA | Gagu, con una frase a testa |

Il docente può fare a chiunque domande sia sui contenuti sia sul codice. Ognuno deve quindi conoscere anche le parti degli altri: per il codice c'è la [guida](guida-codice.md).

## Prima della consegna

- [x] Link, menu, quiz e interazioni provati sul computer (15 dicembre 2026)
- [x] Link della repository inserito nel file Excel dei gruppi su Teams
- [ ] Testi riletti e confrontati con le fonti (Bertoletti)
- [ ] Guida al codice letta da tutti
- [ ] Consegna segnata come completata su Teams ("Consegna" nell'attività)

## Prima di iniziare

- [ ] Sito aperto su https://mirkosio.github.io/id-entita-4bi-gruppo2/ e provato sulla rete della scuola
- [ ] Nota: il sito funziona anche senza Internet (il carattere è nella cartella fonts/)
- [ ] README aperto in un'altra scheda
- [ ] Quiz già compilato, tranne le domande 2 e 4
- [ ] Due prove complete con il cronometro

Se siete in ritardo, tagliate la seconda domanda del quiz e la parte sulla crittografia. Se manca qualcuno, la sua parte passa a chi parla subito prima. Se manca Riva, apre Gagu.
