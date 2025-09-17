document.addEventListener("DOMContentLoaded",function()
{

document.getElementById("inizia").onclick=function()
{
    document.getElementById("scelta").style.display="block" //per far apparire le scelte
    
    this.style.visibility="hidden" //fa sparire il bottone scelta una volta cliccato
    document.getElementById("you").style.backgroundImage="";
    document.getElementById("cpu").style.backgroundImage="";
    document.getElementById("risultato").style.display="none"
}//function inizia 


let puntiYou=0,puntiCpu=0;



let foglia=document.getElementById("foglia")

foglia.onclick=function()
{
document.getElementById("scelta").style.display="none";
document.getElementById("you").style.backgroundImage="url(immagini/foglia.png)";

    let numeroCpu=Math.floor(Math.random()*3);
    console.log(numeroCpu);




    let imgCpu
    let messaggio
    switch(numeroCpu)
    {
        case 0:
            console.log("Partita Patta");
            //document.getElementById("cpu").style.backgroundImage="url(immagini/foglia.png)";
            imgCpu="foglia.png";
            messaggio ="<span class='patta'>Partita Patta!</span>";
            break;
        case 1:
            console.log("Partita Persa");
            //document.getElementById("cpu").style.backgroundImage="url(immagini/forbice.png)";
            imgCpu="forbice.png";
            messaggio="<span class='persa'>Hai Persa! </span>";
            puntiCpu++;
            break;
        case 2:
            console.log("Partita Vinta");
            //document.getElementById("cpu").style.backgroundImage="url(immagini/sasso.png)";
            imgCpu="sasso.png";
            messaggio="<span class='vinta'>Partita Vinta!</span>";
            puntiYou++
            break;
    }
    
    document
            .getElementById("cpu")
            .style.backgroundImage="url(immagini/"+imgCpu+")"
    
    document.getElementById("risultato").innerHTML=messaggio;
    document.getElementById("risultato").style.display="block";


    document.getElementById("punteggioYou").innerText=puntiYou;
    document.getElementById("punteggioCpu").innerText=puntiCpu;
    
    document.getElementById("inizia").style.visibility="visible";

    if(puntiYou==3 || puntiCpu==3){
        //partita finita
        document.querySelector(".gameover").style.display="block";
    }

}//foglia onclick


let forbice=document.getElementById("forbice")

forbice.onclick=function()
{
document.getElementById("scelta").style.display="none";
document.getElementById("you").style.backgroundImage="url(immagini/forbice.png)";

    let numeroCpu=Math.floor(Math.random()*3);
    console.log(numeroCpu);




    let imgCpu
    let messaggio
    switch(numeroCpu)
    {
        case 0:
            console.log("Partita Vinta");
            
            imgCpu="foglia.png";
            messaggio ="<span class='vinta'>Partita Vinta!</span>";
            puntiYou++;
            break;
        case 1:
            console.log("Partita Patta");
           
            imgCpu="forbice.png";
            messaggio="<span class='patta'>Partita Patta! </span>";
            break;
        case 2:
            console.log("Partita Persa");
          
            imgCpu="sasso.png";
            messaggio="<span class='persa'>Partita Persa!</span>";
            puntiCpu++;
            break;
    }

    document
            .getElementById("cpu")
            .style.backgroundImage="url(immagini/"+imgCpu+")"
    
    document.getElementById("risultato").innerHTML=messaggio;
    document.getElementById("risultato").style.display="block";


    document.getElementById("punteggioYou").innerText=puntiYou;
    document.getElementById("punteggioCpu").innerText=puntiCpu;
    
    document.getElementById("inizia").style.visibility="visible";

    if(puntiYou==3 || puntiCpu==3){
        //partita finita
        document.querySelector(".gameover").style.display="block";
    }


}//forcibe onclick



let sasso=document.getElementById("sasso")

sasso.onclick=function()
{
document.getElementById("scelta").style.display="none";
document.getElementById("you").style.backgroundImage="url(immagini/sasso.png)";

    let numeroCpu=Math.floor(Math.random()*3);
    console.log(numeroCpu);
//invece di usare tanti if useremo switch per questo caso



    let imgCpu
    let messaggio
    switch(numeroCpu)
    {
        case 0:
            console.log("Partita Persa");
            
            imgCpu="foglia.png";
            messaggio ="<span class='persa'>Partita Persa!</span>";
            puntiCpu++;
            break;
        case 1:
            console.log("Partita Vinta!");
          
            imgCpu="forbice.png";
            messaggio="<span class='vinta'>Partita Vinta! </span>";
            puntiYou++;
            break;
        case 2:
            console.log("Partita Patta");
           
            imgCpu="sasso.png";
            messaggio="<span class='patta'>Partita Patta!</span>";
            break;
    }

    document
            .getElementById("cpu")
            .style.backgroundImage="url(immagini/"+imgCpu+")"
    
    document.getElementById("risultato").innerHTML=messaggio;
    document.getElementById("risultato").style.display="block";


    document.getElementById("punteggioYou").innerText=puntiYou;
    document.getElementById("punteggioCpu").innerText=puntiCpu;
    
    document.getElementById("inizia").style.visibility="visible";

    if(puntiYou==3 || puntiCpu==3){
        //partita finita
        document.querySelector(".gameover").style.display="block";
    }


}//sasso onclick




document.querySelector(".gameover button").onclick=function(){
    location.reload();
}//refresh



})//DOMcountedloaded chiusura 