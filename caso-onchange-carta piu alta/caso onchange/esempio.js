var cambioColore1
var cambioColore2
var cambioColore3

cambioColore1 = document.getElementById("giallo")
cambioColore2 = document.getElementById("viola")
cambioColore3 = document.getElementById("grigio")

cambioColore1.onchange = function (){
    console.log("cambio in colore giallo!")
    document.body.style.backgroundColor = "yellow"
}
cambioColore2.onchange = function (){
    console.log("cambio in colore viola!")
    document.body.style.backgroundColor = "purple"
}
cambioColore3.onchange = function (){
    console.log("cambio in colore grigio!")
    document.body.style.backgroundColor = "grey"
}