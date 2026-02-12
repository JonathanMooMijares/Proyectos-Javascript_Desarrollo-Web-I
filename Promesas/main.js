//Nombre: Jonathan Eduardo Moo Mijares
//Fecha: 23/10/2025
//Descripción: Tarea 1: Realizaciónd de una app web para consultar información de los personajes de Star Wars usando solo promesas

//nos aseguramos de haber cargado el html
window.onload = function () {
  
  //primero definimos los elementos basicos del html, como h1, contenedor, y lista directamente en javascript con createElement
  //se crea un h1 y se agrega al final del body
  let h1 = document.createElement("h1");
  h1.textContent = "Personajes de Star Wars";
  document.body.appendChild(h1);

  //se crea un div para guardar el la lista de personajes y la info del personaje para darle estilo más adelante
  let container = document.createElement("div");
  container.className = "container";
  document.body.appendChild(container);

  // se crea un ul para guardar la lista de personajes
  let lista = document.createElement("ul");
  document.body.appendChild(lista);

  //creación de una bandera para el manejo de errores en la carga de personajes
  let bandera = true;

  // mediante un for que va a recorrer los personajes del 1 al 83 y crear un li para cada uno de ellos
  for (let noPersonaje = 1; noPersonaje <= 83; noPersonaje++) {
    // en caso de que bandera sea false se rompe el ciclo y vuelve a iniciar
    if (!bandera) break;
    // crea el elemento li y lo agrega al final del ul
    let li = document.createElement("li");
    lista.appendChild(li);

    // se crea una promesa para obtener el json del personaje usando la API de Star Wars
    //en este caso el número del personaje que se quiere consultar será el numero de veces que se repite el for mostrando los 83 personajes existentes
    fetch(`https://swapi.dev/api/people/${noPersonaje}/`)
    // vemos si se obtiene una respuesta
      .then((response) => {
        // caso en que no se obtenga se devuelve un null
        if (!response.ok) return null;
        // de lo contrario devolvemos el json
        return response.json();
      })

      // cunado se convierten los datos del json correctamente se obitene el personaje mediante el numero
      .then((personaje) => {
        // caso de que el personaje no exista por parte de la api (por ser eliminado) se deuelve una cadena de guiones
        !personaje
          ? (li.textContent = `------------------------------------`)
          : (li.textContent = `${noPersonaje}. ${personaje.name}`); // de lo contrario muestra el numero y el nombre del personaje

        // se agrega un evento para que al momento de hacer click en li se ejecute la funcion mostrarDetalles dejando como parametro el noPersonaje
        li.addEventListener("click", function () {
          mostrarDetalles(personaje);
        });
      })
      //en caso de haber un error al cargar los personajes se establece la bandera a false para que el ciclo se rompa y vuelva a iniciar
      .catch(err =>{
        bandera = false;
      }
        );
  }

  //se crea un div que contendrá la información del personaje seleccionado
  let info = document.createElement("div");
  info.className = "info"; // se le añade la clase info para darle estilo más adelante
  document.body.appendChild(info); // se agrega al body

  // se agregan al contenedor la lista y la info para darle estilo más adelante
  container.appendChild(lista);
  container.appendChild(info);

  // se crea la función que nos permitirá mostrar los detalles del personaje seleccionado recibiendo como parametro el número del personaje como se mencionó anteriormente
  function mostrarDetalles(noPersonaje) {
    //se crea una cadena usando template strings para insertar facil y legiblemente los html dentor del div info, 
    //ingresnado información como el nombre, altura, año de nacimiento y las películas
    info.innerHTML = `
       <h1>Información del personaje</h1>
       <h2>${noPersonaje.name}</h2>
        <p><strong>Altura:</strong></p>
        <p>${noPersonaje.height} cm</p>
        <p><strong>Año de nacimiento:</strong></p>
        <p>${noPersonaje.birth_year}</p>
        <h3>Películas:</h3>
        <ul id="pelis"></ul> 
      `; //se crea un ul con id pelis para insertar las películas después

    // para insertar las peliculamos recuperamos el elemento con su id y lo guardamos en una variable
    const pelis = document.getElementById("pelis");

    // mediante el for of recorremos el array de peliculas que se encuentra dentro del json del personaje seleccionado 
    for(let peliculas of noPersonaje.films){
      //mediante un fetch y los arrays de peliculas recorridos con peliculas podemos obtener lo que hay en el json de películas
      fetch(peliculas)
      // convertimos la respuesta en un json
        .then(response => response.json())
        // una vez se obtengan los datos de la pelicula se crea un li para poder agregar solo el titulo de la película dentro del ul de pelis
        .then(pelicula => {
          const liPelis = document.createElement("li");
          liPelis.textContent = pelicula.title;
          pelis.appendChild(liPelis);
        })
        // y en caso de no se pueda obtener la información de la película se muestra un mensaje de error
        .catch(err =>
          alert("Ocurrió un error al cargar la película", err)
        );
    };
  };

  // finalmente para agregar un estilo mejorado a la pagina:
  // se crea un nuevo elemento style
  const style = document.createElement("style");
  // y ponemos lo que contendra éste, en este caso sería una cadena mediante template strings para que sea más facil de leer
  style.textContent = `
        body {
            font-family: Arial; 
            background: #111; 
            color: #eee; 
        }
        h1 { 
            text-align: center; 
        }

        .container {
            display: flex;
            
        }

        /* para toda la lista de personajes */
        ul {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 20px; /* espacio entre los items */
            list-style: none;
            margin: 20px;
            padding-right: 40px;
            margin-left: 10px;
            max-width: 1200px; /* ancho máximo del grid */
            flex: 1;
        }

        li {
            background: #222;
            border-radius: 8px;
            cursor: pointer;
            transition: 0.3s;
            padding: 1em;
            text-align: left;
        }

        li:hover { 
            background: #444; 
        }
  
        /* fin de la lista de personajes */

        /* para el div info */

        .info {
            border: 1px solid #444; 
            text-align: center;
            margin: 20px auto;
            width: 20%; 
            background: #222; 
            padding: 15px; 
            border-radius: 10px; 
            padding-bottom: 30px;
            margin-bottom: 20em;
        }

        .info h1{
            text-align: center;
            padding-bottom: 1em;
            padding-top: 1em;
        }

        .info h2{
            display: inline-block;
            background: #333;
            justify-content: center;
            padding: 1em;
            border-radius: 10px;
            margin-bottom: 40px;
        }

        .info p{
            align-items: left;
            text-align: cenhter;
            font-size: 1.2em;
        }

        .info h3{
            display: inline-block;
            background: #333;
            justify-content: center;
            padding: 1em;
            border-radius: 10px;
        }

        /* para el ul de peliculas */

        #pelis{
          justify-content: center;
        }

        #pelis li{
          background: #333;
          text-align: center;
        }

        #pelis li:hover{
          background: #444;
        }
        /* fin de la lista de peliculas */
        /* fin de div info */
        `;

        // por último se agrega el style al head del documento html
  document.head.appendChild(style);
};

