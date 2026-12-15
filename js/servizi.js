// SERVIZI: mette in evidenza i servizi che accettano l'identità scelta
// I quattro filtri (Tutte, SPID, CIE, CNS) sono pulsanti radio.
// Il JavaScript cambia solo la classe della griglia: a sbiadire le schede
// che non accettano quello strumento pensa il CSS.

// Prendo dalla pagina la griglia dei servizi e il testo sotto i filtri
let griglia = document.getElementById("griglia-servizi");
let testoFiltro = document.getElementById("testo-filtro");

// Funzione con due parametri, usata da tutti i filtri:
// classe: la classe da dare alla griglia (es. "mostra-spid")
// testo: la frase da scrivere sotto i filtri
function filtra(classe, testo) {
  griglia.className = "griglia " + classe;
  testoFiltro.textContent = testo;
}

// Una funzione per ogni filtro
function mostraTutti() {
  filtra("", "Scegli uno strumento per vedere dove funziona.");
}

function mostraSpid() {
  filtra("mostra-spid", "Con SPID entri in INPS, app IO, Agenzia delle Entrate, ANPR e Unica. Per gli altri controlla sul loro sito.");
}

function mostraCie() {
  filtra("mostra-cie", "Con la CIE entri in INPS, app IO, Agenzia delle Entrate, ANPR e Unica. Per gli altri controlla sul loro sito.");
}

function mostraCns() {
  filtra("mostra-cns", "Con la CNS entri in INPS, Agenzia delle Entrate, ANPR e Unica, ma non nell'app IO. Per gli altri controlla sul loro sito.");
}

// "change" scatta quando si sceglie quel filtro
document.getElementById("filtro-tutti").addEventListener("change", mostraTutti);
document.getElementById("filtro-spid").addEventListener("change", mostraSpid);
document.getElementById("filtro-cie").addEventListener("change", mostraCie);
document.getElementById("filtro-cns").addEventListener("change", mostraCns);
