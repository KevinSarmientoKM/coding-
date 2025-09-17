var colore1 = document.getElementById("giallo")
var colore2 = document.getElementById("viola")
var colore3 = document.getElementById("grigio")


colore1.onchange = gestioneColori
colore2.onchange = gestioneColori
colore3.onchange = gestioneColori

// useremo value per dare il colore 
function gestioneColori(event){
    // console.log(event.target.value)


var bodyTag = document.body

bodyTag.style.backgroundColor = event.target.value

}