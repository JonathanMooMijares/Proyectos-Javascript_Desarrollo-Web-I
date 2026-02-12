//Nombre: Jonathan Eduardo Moo Mijares
//Fecha: 17/10/2025
//Descripción: Ejercio de Clase 4: Uso de Async y Await con la Api de Star Wars

//nos aseguramos de haber cargado el html
window.onload = function(){

    //pedimos al usuario que ingrese el número del personaje que quiera saber
    let personaje = prompt("¿Qué número de personaje quieres ver? 1 al 83");

//creación de la función del video usando try catch para el manejo de errores
async function showData(){
    try{
        
    //declaramos json para que espere lo que recuperamos de getData
    const json = await getData(); 

    //mismo caso pero que espere lo de getPlaneta usando como parametro lo dado en getPlaneta
    const jsonPlaneta = await getPlaneta(json.homeworld); //en este caso la url de Homeworld en People

    //creamos una tabla con js para mostrar los datos
    let table = `
                <h1 align="center">Datos del personaje</h1>
                <table border ="1" align="center" width="30%">
                    <tr>
                        <th>Nombre</th>
                        <th>Planeta de Origen</th>
                    </tr>
                    
                    <tr align="center">
                        <td>${json.name}</td>
                        <td>${jsonPlaneta.name}</td>
                    </tr>
                </table>
    `;    

    //y lo insertamos en el html en el body
    document.body.innerHTML = table;
    } catch(err){ //este es caso deque no encuentre la información manda un mensaje de error
        console.error(err);
        document.body.innerHTML = `<p>Ocurrió un error al cargar los datos y no se encuentra el personaje.</p>`;
    }
}


//función dada en el tutorial que nos devuelve el json de la api 
function getData(){
    // con el fetch podemos obtener el json de la api de Star Wars, obteniendo todo los datos de un personaje por su número
    return fetch(`https://swapi.dev/api/people/${personaje}/`) // buscamos al personaje mediane el prompt inicial
    .then(response => response.json())
    .then(json => json);
}

//funcion clon de la del tutorial pero que devuelve la información de los planetas usando como parametro el el homeworld de la persona dentro de la api de people
function getPlaneta(apiPlaneta){
//en este caso el fetch serpia la url dada en people al momento de mostrar el lugar de origen del personaje  homeworld": "https://swapi.dev/api/planets/1/",
    return fetch(apiPlaneta)
    .then(response => response.json())
    .then(json => json);
}


showData();
}