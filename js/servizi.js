// Filtro dei servizi (pagina servizi.html): scegli SPID, CIE o CNS e restano
// in evidenza solo i servizi che la accettano.
// Id usati: filtro-tutti, filtro-spid, filtro-cie, filtro-cns, griglia-servizi, testo-filtro
// Il JS cambia solo la classe della griglia, le altre schede le sbiadisce il CSS.

let filtroTutti = document.getElementById("filtro-tutti");
let filtroSpid = document.getElementById("filtro-spid");
let filtroCie = document.getElementById("filtro-cie");
let filtroCns = document.getElementById("filtro-cns");
let griglia = document.getElementById("griglia-servizi");
let testoFiltro = document.getElementById("testo-filtro");

// Parte ogni volta che si sceglie un filtro: guarda quale è spuntato
// e dà alla griglia la classe giusta, con la frase da scrivere sotto.
function filtra() {
  if (filtroSpid.checked) {
    griglia.className = "griglia mostra-spid";
    testoFiltro.textContent = "Con SPID entri in INPS, app IO, Agenzia delle Entrate, ANPR e Unica. Per gli altri controlla sul loro sito.";
  } else if (filtroCie.checked) {
    griglia.className = "griglia mostra-cie";
    testoFiltro.textContent = "Con la CIE entri in INPS, app IO, Agenzia delle Entrate, ANPR e Unica. Per gli altri controlla sul loro sito.";
  } else if (filtroCns.checked) {
    griglia.className = "griglia mostra-cns";
    testoFiltro.textContent = "Con la CNS entri in INPS, Agenzia delle Entrate, ANPR e Unica, ma non nell'app IO. Per gli altri controlla sul loro sito.";
  } else {
    // "Tutte": nessuna classe in più, quindi nessuna scheda sbiadita
    griglia.className = "griglia";
    testoFiltro.textContent = "Scegli uno strumento per vedere dove funziona.";
  }
}

// Tutti e quattro i filtri chiamano la stessa funzione
filtroTutti.addEventListener("change", filtra);
filtroSpid.addEventListener("change", filtra);
filtroCie.addEventListener("change", filtra);
filtroCns.addEventListener("change", filtra);
