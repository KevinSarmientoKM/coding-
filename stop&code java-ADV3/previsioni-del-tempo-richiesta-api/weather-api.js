document.addEventListener("DOMContentLoaded",()=>{

// Dichiaro la apiRoot, mi ritorno il file contenenti le città in formato json e le aggiungo alla select
const apiRoot = "https://raw.githubusercontent.com/pmontrasio/codici-stati/master/dist/countries.json";

// Inizio la chiamata all'API delle nazioni ============================================

const xhr=new XMLHttpRequest()
let objResponse
xhr.open("GET",apiRoot,true)
xhr.addEventListener("readystatechange",()=>{

    if(xhr.readyState==4 && xhr.status==200){

        console.log(xhr.responseText)
        objResponse=JSON.parse(xhr.responseText)
        let citta = document.getElementById('selectCitta');
        // Se il nome italiano risulta undefined, viene saltato
         
        /*objresponse e un oggetto ==> per fare la scansione delle proprieta dell oggetto ho usato la struttura ciclica (for...in ) -- p [nome delle sigle dei paesi= ex ITA italia --quindi p=ITA] come nome proprieta , 
        objResponse come oggetto contenitore .
         qunado si fas una scansione delle proprieta con il ciclo for..in 
        per ottenere il valore delle proprieta si utuilizza la notazione array . ovvero se e p è il nome della proprieta , 
        objResponse [p] è il valore della proprieta */

        //objResponse[p].italian_country_name_1=sarebbe objResponse e tutto l array che contiene i paesi e italian_country_name_1=sarebbe il valore associato alla proprieta della sigla del paese 
        
        //continue = significa che se si verifica nella if la condizione allora passa direttamente al else 

        //.italian_country_name_1 == undefined sarebbe che ci sono valore undefined quindi con continue saltano e esce dal loop 

        for(let p in objResponse){
            if(objResponse[p].italian_country_name_1 == undefined){
                //Se il valore del nome è undefined salto la "nazione"
                continue; //esco da questo loop - entro nell loop sucessivo 
            } else{
                // Inietto nel tag select tutti i nomi delle nazioni
                //per ogni loop inietto nella select una OPTION
                //attributo [.value]= sigla 2 caratteri della nazione ; testo visualizzato  => nome della nazione per esteso 
                citta.innerHTML += `
                <option value="${objResponse[p].iso3361_2_characters}">
                ${objResponse[p].italian_country_name_1}
                </option>`
            }
        }//objResponse[p].iso3361_2_characters= sarebbe all interno della response che sarebbe l array  abbiamo scelto come iniezione .iso3361_2_characters =che sarebbe la sigla della nazione in due caratteri 

    }else{
        throw new Error(`SI e verificato il seguente errore: ${xhr.status} - ${xhr.statusText}`) //con questa riga e possibile gestire l eccezione e mostrare un errore  "personalizzato " , invece di mostrare l errore del browser relativo al crash dell applicazione. in questo caso faccio apparire la scritta : si e verificato l errore : 404 not found , oppure 400 bad request , oppure 500 internal server error.
        //NOTA : error e una classe speciale di JS  come RegExp- Math -String -Date
    }

})//chiusura readystatechange 

xhr.send()

//Fine FETCH delle nazioni ===========================================================
//preambolo : nel tempo oltrer alla metodologia  "nativa" - USARE direttamente XmlHttpRequest ne sono state create altre ogniuna delle quali ha il suo vantaggio  / svantaggi 

/*nota 
che la prima cosa che si dovrebbe fare in un corso di AJAX e comunque far vedere questa soluzione NATIVA perche tutte le altre metodologie sono dei WRAPPER , ovvero strati di software che vanno a lavorare comunque sullo stesso oggetto XmlHttpRequest.
non ci sono altri oggetti che effettuano request / response ajax  */

//la prima in ordine di tempo e stata &.ajax nella libreria Jquery

// Gestisco evento submit della form tramite FETCH

 const form = document.getElementById("form");
 
 form.addEventListener("submit",(e)=>{
    e.preventDefault();
    let inputCitta = document.getElementById("inputCitta").value;
    let selectedCountry = document.getElementById('selectCitta').value
    
    const apikey = "3d8aa45f7271f6bcb67cba7a6b0896d7";


    //nota = la funzione js encodeURIComponent trasforma i caratteri NON autorizzati per una request HTTP (blank , '_) sostituendoli con caratteri autorizzati (blank => %20 ect ect)
    let apiRootWeather = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(inputCitta)},${encodeURIComponent(selectedCountry)}&appid=${apikey}`;

        fetch(apiRootWeather).then((response)=>{
            if(response.ok){
                return response.json();
            } throw new Error(`${response.status} - ${response.statusText} - Rivedi i dati immessi`);
        }).then((data)=>{
            // Inizietto una tabella nel div Result, che conterrà i valori presi dall'API
            result.innerHTML = `
            <br>
            <h3>Sitazione meteo: ${inputCitta} - ${selectedCountry}</h3>
            <table class="table">
                <tbody>
                    <tr>
                        <th scope="row">Situazione</th>
                        <td>${data.weather[0].description}</td>
                    </tr>
                    <tr>
                        <th scope="row">Vento</th>
                        <td>${data.wind.speed} m/sec</td>
                    </tr>
                    <tr>
                        <th scope="row">Pressione</th>
                        <td>${data.main.pressure}</td>
                    </tr>
                    <tr>
                        <th scope="row">Temperatura</th>
                        <td>min ${toCelsius(data.main.temp_min)}° - max ${toCelsius(data.main.temp_max)}°</td>
                    </tr>
                    <tr>
                        <th scope="row">Umidità</th>
                        <td>${data.main.humidity}%</td>
                    </tr>
                </tbody>
                </table>
            `})
        
        
        //catch sarebbe l intercettazione dell errore 
        .catch(e => {
            result.innerHTML = `<h3>${e}</h3>` // Stampo l'errore dentro il div Result
        }) // Fine catch
 })// fine submit

form.addEventListener("reset",()=>{
    result.innerHTML = "";
})

}) // DOM CHIUSO


function toCelsius(celsius) {
  let kelvinToCelsius = Math.trunc(celsius - 273,15);
  return kelvinToCelsius
}// Funzione che mi trasforma i gradi da Kelvin a Celsius. Ho voluto usare questa funzione per togliere pure i numeri dopo la virgola e far vedere un po' di skills, ma potevo benissimo fare il calcolo direttamente inline :)

//opppure math.ceil per eccesso o math.floor per ecccesso