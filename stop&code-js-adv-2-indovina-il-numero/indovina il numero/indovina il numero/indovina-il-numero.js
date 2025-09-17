window.addEventListener("DOMContentLoaded", () => {

 let btn_indovina= document.getElementById('btn_indovina')
 let numeroEstratto = Math.floor(Math.random() * 99) + 1;
 console.log(numeroEstratto)
 let indovinato = false;
 
 let cont = 1;

 document.forms[0].onreset=function(){
     location.reload()
 }

 btn_indovina.onclick=function(e){
    e.preventDefault();

   
    if(indovinato == true) return;
        
    var num_tentativi = parseInt(document.getElementById('num_tentativi').value)

    var num_da_indovinare = parseInt(document.getElementById('num_da_indovinare').value)

    var result= document.getElementById('result')
    var success = document.getElementById('success')
  
    var indovina = document.getElementById('indovina')
  
    if (!controllaDati(num_tentativi,num_da_indovinare)){
        console.log('Immissione dati errata')
        result.innerHTML ='Immissione dati errata'
        fadeIn_fadeOut(result);
        
        return;
    }

    document.getElementById('num_tentativi').setAttribute('disabled', 'true')

    console.log(cont, num_tentativi)
    

            if (numeroEstratto > num_da_indovinare) {
            
                    if(cont == num_tentativi){
                        console.log("Peccato non hai indovinato! Riprova")
                        result.innerHTML ="GAME OVER! VUOI FARE UN'ALTRA PARTITA?"
                        btn_indovina.setAttribute('disabled', true)
                        fadeIn_fadeOut(result);
    
                    }
                        
                    else{
                        console.log(`Tentativo ${cont} errato. Inserisci un numero più grande`)

                        result.innerHTML=`Tentativo ${cont} errato. Inserisci un numero più grande`

                        fadeIn_fadeOut(result);

                    } 
               
            }    
            
            if (numeroEstratto < num_da_indovinare)  {
                 if(cont == num_tentativi){
                        console.log("Peccato non hai indovinato! Riprova")
                        result.innerHTML="GAME OVER! VUOI FARE UN'ALTRA PARTITA?"
                        btn_indovina.setAttribute('disabled', true)
                        fadeIn_fadeOut(result);
                        
                       
                    }
                    else{
                        console.log(`Tentativo ${cont} errato. Inserisci un numero più piccolo`)
                        result.innerHTML=`Tentativo ${cont} errato. Inserisci un numero più piccolo`
                        
                        fadeIn_fadeOut(result);
                    } 
             
            } 
            
            if(numeroEstratto == num_da_indovinare) {
                console.log(`Bravo!! Hai indovinato al tentativo ${cont}`);
                success.innerHTML=`Bravo!! Il numero estratto è ${numeroEstratto}. Hai indovinato al tentativo ${cont}!! Vuoi giocare di nuovo?`
                success.style.display="block"
                //fadeIn_fadeOut(success);
                
                btn_indovina.setAttribute('disabled', true)
                indovinato = true;
              
            }

        cont++
 
    }

} )

function controllaDati(n1, n2){
    if (n1=="" || isNaN(n1) ||
        n2=="" || isNaN(n2)
    ){return false}
        else{return true}
}

function fadeIn_fadeOut(elem){
     
    $(elem).fadeIn(600)
        setTimeout(()=>{
            $(elem).fadeOut()
        },3000) 
}