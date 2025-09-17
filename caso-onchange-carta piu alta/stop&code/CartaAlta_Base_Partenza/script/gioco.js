// dichiaro le variabili 
var you,cpu,messaggio;
you=document.getElementById("you");
cpu=document.getElementById("cpu");
messaggio=document.getElementById("messaggio")
/* console.log(you)
console.log(cpu) */

you.innerHTML="";
cpu.innerHTML="";
messaggio.innerHTML="";


// console.log("gioca");


gioca.onclick=function(){

var numeroYou,numeroCpu;
// estrazione casuale 
numeroYou=Math.floor(Math.random()*10)+1;
numeroCpu=Math.floor(Math.random()*10)+1;

//    console.log(numeroYou,numeroCpu);


you.innerHTML="<span>"+numeroYou+"</span>";
cpu.innerHTML="<span>"+numeroCpu+"</span>";


var esito;

if(numeroYou>numeroCpu) //caso vittoria
{
esito="Complimenti Hai vinto!";
}
 if(numeroCpu>numeroYou) //caso sconfitta
{
    esito="Hai perso! Ritenta";
}
if(numeroYou==numeroCpu)//caso patta 
{
    esito="Partita patta";
}

console.log(esito)

// mostra il messaggio 
messaggio.innerHTML=esito;

}//onclick.function
