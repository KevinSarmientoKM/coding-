/*fasi di creazione 
1 creare le 16 caselle li di cui 1 ha la classe speciale bomba
2 inserire le immagini su ogni casella con onclick
3 creare la funzione per estrazione casuale su ogni casella 
4 creare una funione in cui una volta trovata la bomba il gioco si ferma 
5 creare una funzione che funga da contatore
6 creare un evento in cui una volta finito il gioco si debba ricominciare con un button 
*/ 

let contaClick=0;//e una variabile globale perche sta fuori da qualsiasi funzione

document.addEventListener("DOMContentLoaded",function(){
//creiamo una variabile = random  - floor e per un arrotondamento per DIFETTO tra 0 e 15 
     let random=Math.floor(Math.random()*16)+1; //si avra un estrazione tra 0 e 16 (+1 e per contare lo zero incluso)
    let lista=document.querySelector("#gioco > ul");
//ora dobbiamo costruire un ciclo con 16 li
    for(let i=0;i<16;i++) //i=0 (cioe punto di partenza)- i<16(condizione  n come fine ciclo quindi cnta tra 0-15)- i++(cioe dopo il ciclo aumenta di +1)ex dopo aver contato 6 passi a 7 fino a 15
    {
       //ora dobbiamo inserire nel ul gli li
       // ma non ci sono ne div ne classi nelle ul quindi usiamo il (div=gioco) dove si trova dentro gli ul 
        //lista=contenuto.... sarebbe usare la variabile creata con nome lsta e poi aggiungiamo .innerHTML+=("<li></li>")
       //useremo il queryselector per prendere il div gioco e prendere ul e mettimao INNERHTML per inserire li
        //lista.innerHTML+="<li></li>"; con questo creeremo i 16 li ma saranno tutti uguali quindi se dobbiamo mettere un li diversa da tutti USEREMO  IF
        //ora creiamo un if per far si che si costruisce un li diverso dagli altri che sarebbe BOMBA
        if(i==random)
        {
            lista.innerHTML+="<li class='bomba'></li>";
        }
        else
        {
            lista.innerHTML+="<li></li>"
        }
//+=serve per eggiunger e non sovrascrivere quindi appariranno 16 box   
        console.log(i,random);//test
    }//ciclo for chiusura
//selezioniamo tutti gli li con queryselectorall e lo rendiamo una variabile con un nome a piacere in questo caso usiamo (tuttiGlili)
    let tuttiGlili=document.querySelectorAll("#gioco li")
    //console.log(tuttiGlili);

//creiamo un contatore del gioco




//ora si crea un array(contenitore) per gestire il click
for(let i=0;i<tuttiGlili.length;i++)
{
    
    tuttiGlili[i].onclick=function(){//cioe ad ogni li si attiva l evento click
//ora dobbiamo individuare effettivamente su quale casella facciamo click nel interfaccia
//console.log(tuttiGlili[i]);//questo controllo vale solo nel caso di LET se mettiamo VAR su console apparira undefined cioe non riconosciuto
    console.log(this);//con this mi rappresenta  la scelta



        if(this.style.backgroundImage.length==0)
    {
    contaClick++; //attiva il contattore e conta solo quelli clickatti sui quadrotti 
    }


   
    if(this.classList.contains("bomba"))//cioe se quessto this ha la classe bomba allora ....
    {
    //console.log("gioco finito");//se troviamo la bomba appare su console gioco finito 
    //ora inseriamo l immagine della bomba come abbiamo fatto con else 
    //this.style.backgroundImage="url(immagini/bomb.png)";
    //aggiungeremo la funzione fineDelgioco
    fineDelgioco()//si usa questa funzione per semplificare l organizzazione 
    }
    else{
        console.log("gioco continua");
        //ora inseriamo l immagine dell arcobaleno con this(che sarebbe li)
        //style.backgroundImage="url(cartella/nome dell immagine)"
        this.style.backgroundImage="url(immagini/rainbow.png)";
    }
    }// chiusura onclick
}//chiusura for 

//ora inseriamo la funzione onclick su new che sarebbe il restart del gioco
document.getElementById("new").onclick=function()
{
    location.reload();
}

});//DOMContentLoaded



//ora creiamo lo span (fine gioco) da bloccare lo schermo 
//1 aggiungi l immagine della bomba
//2 fai comparire la scritta fine
//3lo spann presente al gioco possa bloccare il gioco 
function fineDelgioco() //creiamo questa funzione per applicare ppoi oltre all immagine anche l evento bloccagioco
    {
        document.querySelector(".bomba").style.backgroundImage="url(immagini/bomb.png)";
        document.querySelector("#gioco span").classList.add("bloccaGioco");//con classList.add AGGIUGE allo span la classe bloccagioco e impedisce di continuare
        document.getElementById("fine").style.display="block"//cosi fancendo il gioco finisce e si blocca e appare la schermata di fine
        //inseriamo ora il contatore
        document.querySelector("#fine span").innerHTML=contaClick;
    }//function fineDelgioco