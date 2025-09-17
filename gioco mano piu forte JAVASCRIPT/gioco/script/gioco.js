/*creaazione gioco
step=0 reset dell interfaccia 
step=1 attivar il button(click sul bottone)
step=2 estraggo i due numeri random e li salvo con due variabili distinte
step=3 scrivi nel contenuto delle carte 
step=4 confronto i numeri per decretare l esito della partita
step=5 scrivo un messagio a video , conseguente all esito
*/ 
//stp =0 iniziare senza numeri //come far sparire i numeri 
let you,cpu,messaggio;
you=document.getElementById("you");
cpu=document.getElementById("cpu");
messaggio=document.getElementById("messaggio")
console.log(you)
console.log(cpu)

you.innerHTML="";
cpu.innerHTML="";
messaggio.innerHTML="";

//step=0 3/4 creiamo lo score
let punteggioYou=0,punteggioCpu=0;
console.log(punteggioYou,punteggioCpu);


//step=1 attivare il button
console.log("gioca");
gioca.onclick=function(){

    //step2
   let numeroYou,numeroCpu;
   numeroYou=Math.floor(Math.random()*10)+1;
   numeroCpu=Math.floor(Math.random()*10)+1;
   
   console.log(numeroYou,numeroCpu);

//step=3
   you.innerHTML="<span>"+numeroYou+"</span>";
   cpu.innerHTML="<span>"+numeroCpu+"</span>";

//step=4
let esito;

if(numeroYou>numeroCpu)
{
esito="Complimenti Hai vinto!";
punteggioYou++;

}
if(numeroCpu>numeroYou)
{
    esito="Hai perso! Ritenta";
    punteggioCpu++;
}
if(numeroYou==numeroCpu)//per confronto usare ==
{
    esito="Partita patta";

}

console.log(esito)
console.log(punteggioYou,punteggioCpu)



//step=5 
messaggio.innerHTML=esito;
//step 0 3/4
puntiYou.innerHTML=punteggioYou;
puntiCpu.innerHTML=punteggioCpu;

}//onclick.function
