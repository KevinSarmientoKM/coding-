document.addEventListener("DOMContentLoaded",function(){

const switcher = document.getElementById("brandSwitch"); // Richiamo lo Switcher "select" dal HTML

// Scrivo tutte le casistiche all'interno di un Array
const casistiche = [
    {sito:"Sito", homepage:""},
    {sito:"Apple", homepage:"https://www.apple.com/"},
    {sito:"Google", homepage:"http://www.google.com/"},
    {sito:"Yahoo", homepage:"https://www.yahoo.com/"},
    {sito:"Amazon", homepage:"https://www.amazon.com/"},
    {sito:"GitHub", homepage:"https://github.com/"},
    {sito:"Microsoft", homepage:"https://www.microsoft.com/it-it/"},
];

// Gestisco l'azione al interno di un ciclo for di modo che si ripeta per ogni singola casistica
for (let i=0; i<casistiche.length; i++){
    const singoloCaso = document.createElement("option"); // Creo un elemento "option"
    singoloCaso.text = casistiche[i].sito; // Gli assegno il sito sotto forma di testo
    singoloCaso.value = casistiche[i].homepage; // e l'homepage come valore
    switcher.add(singoloCaso); // Inserisco l'elemento "option" all interno del mio Switcher "select" nel HTML
}

// Aggiungo un evento di modo che al "change" della "select" cambi la "location" della pagina
switcher.addEventListener("change", function(){
    /* window.location.href = this.value; // Cambio la "location" con il "value" del homepage */
    window.open(this.value, "_blank"); // Sostituisco "location.href" con "open" cosi da per includere il target blank ed aprilo in un altra pagina
})

}); // DOMContentLoaded