document.addEventListener('DOMContentLoaded', () => {

    let numeroVincente = Math.floor(Math.random() * 100) + 1;
    console.log(numeroVincente);

    tentativi = document.getElementById('tentativi');
    indovina = document.getElementById('indovina');


    buttonIndovina = document.getElementById('buttonIndovina');
    buttonNewgame = document.getElementById('buttonNewgame');


    let tentativieffettivi = 0;

    var risultato = document.getElementById('risult');
    var messaggio = document.getElementById('messaggio');

    indovina.disabled = true;


    buttonIndovina.addEventListener('click', function (e) {

        e.preventDefault();
        console.log('click');





        let tentativiUser = tentativi.value;
        console.log(tentativiUser)

        if (tentativiUser > 10 || tentativiUser == 0) {
            console.log('Numero non valido');
            messaggio.innerHTML = "il numero devo essere compreso tra 1 e 10"
            messaggio.style.visibility = "visible";
            messaggio.style.opacity = "1";
            setInterval(fadeOut(messaggio), 1000)
        }

        if (tentativiUser != 0 && tentativiUser <= 10) {

            tentativi.disabled = true;
            indovina.disabled = false;
            buttonIndovina.innerHTML = "Indovina";

        }




        let indovinaUser = indovina.value;
        let suggerimento = "inserisci un numero "


        if (indovinaUser != 0 && indovinaUser <= 100 && indovinaUser != numeroVincente && indovinaUser < numeroVincente) {
            tentativieffettivi++
            console.log(tentativieffettivi)
            console.log(indovinaUser)

            suggerimento = suggerimento + " più alto"

            messaggio.innerHTML = "Tentativo n " + tentativieffettivi + " " + suggerimento
            messaggio.style.visibility = "visible";
            messaggio.style.opacity = "1";
            setInterval(fadeOut(messaggio), 1000)




        }

        else if (indovinaUser != 0 && indovinaUser <= 100 && indovinaUser != numeroVincente && indovinaUser > numeroVincente) {
            tentativieffettivi++
            console.log(tentativieffettivi)
            console.log(indovinaUser)
            suggerimento = suggerimento + "più basso"


            messaggio.innerHTML = "Tentativo n " + tentativieffettivi + " " + suggerimento
            messaggio.style.visibility = "visible";
            messaggio.style.opacity = "1";
            setInterval(fadeOut(messaggio), 1000)

        }


        else if (indovinaUser.length = 0 || indovinaUser > 100) {
            console.log('il numero devo essere compreso tra 1 e 100')
            messaggio.innerHTML = "il numero devo essere compreso tra 1 e 100"

            messaggio.style.visibility = "visible";
            messaggio.style.opacity = "1";
            setInterval(fadeOut(messaggio), 1000)

        }

        else if (indovinaUser.length > 0 && indovinaUser < 1) {
            console.log('il numero devo essere compreso tra 1 e 100')
            messaggio.innerHTML = "il numero devo essere compreso tra 1 e 100"

            messaggio.style.visibility = "visible";
            messaggio.style.opacity = "1";
            setInterval(fadeOut(messaggio), 1000)

        }

        if (tentativieffettivi != 0 && tentativieffettivi == tentativiUser) {
            console.log("gameover")
            buttonIndovina.disabled = true;
            indovina.disabled = true;
            risultato.innerHTML = "Hai Perso!!!!"
            risultato.style.visibility = "visible";
            risultato.classList.add("loser");
            messaggio.style.visibility = "hidden";


        }

        if (indovinaUser == numeroVincente) {
            console.log("win")
            indovina.disabled = true;
            buttonIndovina.disabled = true;
            console.log("complimenti hai vinto con " + tentativieffettivi + " tentativi")
            tentativieffettivifinali = tentativieffettivi + 1

            risultato.innerHTML = "Complimenti hai vinto! Il numero estratto è " + numeroVincente + ", hai indovinato al tentativo n " + tentativieffettivifinali;

            risultato.style.visibility = "visible";
            risultato.classList.add("win")
        }





    })


    buttonNewgame.addEventListener("click", function (e) {
        e.preventDefault
        window.location.reload()
    });






})//DOM





function fadeOut(messaggio) {
    setInterval(function () {
        var opacity = messaggio.style.opacity;
        if (opacity > 0) {
            opacity -= 0.1;
            messaggio.style.opacity = opacity;
        }
    }, 2000);
}