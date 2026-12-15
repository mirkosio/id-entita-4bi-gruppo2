// Filtro dei servizi: scegli SPID, CIE o CNS e restano in evidenza solo i servizi che la accettano.
// Il JS cambia solo la classe della griglia, le altre schede le sbiadisce il CSS.

let griglia = document.getElementById("griglia-servizi");
let testoFiltro = document.getElementById("testo-filtro");

// La usano tutti i filtri: classe da dare alla griglia + frase da scrivere sotto
function filtra(classe, testo) {
  griglia.className = "griglia " + classe;
  testoFiltro.textContent = testo;
}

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

document.getElementById("filtro-tutti").addEventListener("change", mostraTutti);
document.getElementById("filtro-spid").addEventListener("change", mostraSpid);
document.getElementById("filtro-cie").addEventListener("change", mostraCie);
document.getElementById("filtro-cns").addEventListener("change", mostraCns);
