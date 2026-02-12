//Nombre: Jonathan Eduardo Moo Mijares
//Fecha: 24/10/2025
//Descripción: Ejercicio de Clase 4: Mostrar todos los personajes Marvel con Async/Await


// funcion para asegurar que todo en el html este cargado
window.onload = function () {

  // creacion de elementos generales para la página, h1, divs, input y botones

  // titulo
  let titulo = document.createElement("h1");
  titulo.className = "titulo";
  titulo.textContent = "Personajes del Universo Marvel";
  document.body.appendChild(titulo);

  // div para contener todos lo elementos de la página
  let contenedor = document.createElement("div");
  contenedor.className = "contenedor";
  document.body.appendChild(contenedor);

  // creacion de elementos para realizar la busqueda de personajes
  // div para contener el input
  let inputContenedor = document.createElement("div");
  inputContenedor.className = "inputContenedor";
  inputContenedor.placeholder = "Ingresa un nombre de personaje";
  contenedor.appendChild(inputContenedor);

  // input para ingresar el nombre del personaje
  let input = document.createElement("input");
  input.className = "input";
  input.type = "text";
  input.placeholder = "Ingresa un nombre de personaje";
  inputContenedor.appendChild(input);

  // boton para realizar la busqueda
  let boton = document.createElement("button");
  boton.className = "boton";
  boton.textContent = "Buscar";
  inputContenedor.appendChild(boton);

  // div para contener las tarjetas de los personajes generales
  let contenedorTarjetas = document.createElement("div");
  contenedorTarjetas.className = "contenedorTarjetas";
  contenedor.appendChild(contenedorTarjetas);

  // Datos de autenticación
  // recogemos los datos que tiene el archivo api_marvel.js para poder obtener lo necesarios para usar la URL de la API de Marvel y lo guardamos en unas variables
  const [timestamp, apiKey, hashValue] = [ts, publicKey, hashVal];

  // Función creada para mostrar los datos de los personajes generales
  async function showData() {
    // intentamos obtener los datos de los personajes generales usando la función getAllCharacters 
    try {
      // al desplegar la funcion se tiene que esperar que la función getAllCharacters se complete y mande los 100 personejes
      const json = await getAllCharacters();
      // lo obtenido lo guardamos en la variable personajes
      const personajes = json.data.results;

      // Recorremos todos los personajes con un for of devueltos para poder mostrarlos cada uno en una tarjetra dentro de la página
      for (let personaje of personajes) {

        // creamos un elemento div general donde estará el contenido de cada tarjeta
        let contenidoTarjetas = document.createElement("div");
        contenidoTarjetas.className = "contenidoTarjetas";
        contenedorTarjetas.appendChild(contenidoTarjetas);

        // creamos un elemento h2 donde estará el titulo de cada tarjeta
        let tituloConttarjeta = document.createElement("h2");
        tituloConttarjeta.className = "tituloConttarjeta";

        // creamos un elemento img donde estará la imagen de cada tarjeta
        let imagenConttarjeta = document.createElement("img");
        imagenConttarjeta.className = "imagenConttarjeta";

        // en este caso el titulo h2 tendrá el nombre del personaje obtenido por el json
        tituloConttarjeta.textContent = personaje.name;
        // en este caso la imagen se obtiene del json combinando el path y la extension
        imagenConttarjeta.src = `${personaje.thumbnail.path}.${personaje.thumbnail.extension}`;
        // añadimos el elemento h2 y el img a la div contenidoTarjetas
        contenidoTarjetas.appendChild(tituloConttarjeta);
        contenidoTarjetas.appendChild(imagenConttarjeta);

        // ahora para mostrar la información detallada de cada personaje, se crea un evento click para que cuando se haga click en la tarjeta se muestre la información detallada
        contenidoTarjetas.addEventListener("click", function () {
          // llamamos a la función construirDetalle que se encargará de mostrar la información detallada
          construirDetalle(personaje);
        });
      }
      // si no se encuentran personajes, se muestra un mensaje de error
    } catch (err) {
      console.error(err);
      alert(
        "Ocurrió un error al cargar los datos. Verifica tus llaves o hash."
      );
    }
  }

  // Función que obtiene los personajes generales
  function getAllCharacters() {
    // se construye la url para obtener los personajes generales usando la URL de la API de Marvel, poniendo los valores de la autenticación y el límite de resultados
    const url = `https://gateway.marvel.com:443/v1/public/characters?ts=${timestamp}&apikey=${apiKey}&hash=${hashValue}&limit=100`;

    // se realiza la llamada a la API de Marvel y se devuelve el json de la respuesta
    return fetch(url)
      // se verifica si la respuesta es correcta y se devuelve el json
      .then((response) => {
        if (!response.ok) throw new Error("Error en la respuesta de la API");
        return response.json();
      })
      .then((json) => json);
  }

  //Funcion para obtener los personajes mediante el input 
  async function showAnyCharacter(nameStart) {
    // obtenemos el resultado de la busqueda de personajes mediante el input usando &nameStartsWith=${nameStart} para que solo se devuelvan los personajes que comienzan con el nombre ingresado
    const url = `https://gateway.marvel.com:443/v1/public/characters?ts=${timestamp}&apikey=${apiKey}&hash=${hashValue}&nameStartsWith=${nameStart}`;
    // se realiza la llamada a la API de Marvel y se devuelve el json de la respuesta
    const response = await fetch(url);
    const json = await response.json();
    return json.data.results;

    }

    // se crea un elemento ul para guardar las sugerencias de personajes
    let listaSugerencias = document.createElement("ul");
    listaSugerencias.className = "listaSugerencias";
    inputContenedor.appendChild(listaSugerencias);

    // creamos una bandera para que cheque si hay una búsqueda en proceso, y así evitar multiples busquedas
    let bandera = false;

    // se agrega un evento listener para la entrada del usuario en el input para que cuando se ingrese un nombre de personaje se realicen las llamadas a la API de Marvel
    input.addEventListener("keyup", async () => {
        // en caso de haber una búsqueda en proceso se evita realizar otra
        if (bandera) return;
        // limpiamos las sugerencias anteriores
        listaSugerencias.innerHTML = "";
        // obtenemos el valor del input y lo limpiamos con .trim() para eliminar espacios en blanco al principio y final
        let iniciales = input.value.trim();
      
        // evitamos llamadas con poco texto en este caso se tendrá que ingresar al menos 3 caracteres
        if (iniciales.length < 3) return; 

        //cuano haya una búsqueda en proceso se pone en true para evitar realizar otra hasta que termine
        bandera = true;
        // se realizan las llamadas a la API de Marvel para obtener los personajes con el nombre ingresado, esperando que las iniciales puestas coincidan con la url de la API de Marvel en showAnyCharacter
        const resultados = await showAnyCharacter(iniciales);

        //cuando termine la búsqueda se pone en false para permitir realizar otras busquedas, todo despues de los datos recibidos en "resultados"
        bandera = false;

        // si no se encuentran personajes con ese nombre, se muestra un mensaje de error en la lista de sugerencias
        if (resultados.length === 0) {
            let liSugerencia = document.createElement("li");
            liSugerencia.className = "liSugerencia";
            liSugerencia.textContent = "No hay personajes con ese nombre";
            listaSugerencias.appendChild(liSugerencia);
        }

        //usando un for of se recorren los personajes que tengan esa inicial y se crean li para cada uno de ellos
        for (let personaje of resultados) {

            // se crea un li para cada uno de los personajes obtenidos dentro de resultados
            let liSugerencia = document.createElement("li");
            liSugerencia.className = "liSugerencia";
            liSugerencia.textContent = personaje.name;
            listaSugerencias.appendChild(liSugerencia);

            // y al momento de hacer click en el li el valor que tendrá el input será el nombre del personaje seleccionado
            liSugerencia.addEventListener("click", () => {
                input.value = personaje.name;
                // se agrega un atributo dataset a el input para que cuando se hace click en el li se pueda obtener el id del personaje seleccionado
                input.dataset.selectedId = personaje.id;

            });
        }
    });
    

     // con el boton para obtener los personajes creamos un evento listener para que cuando se haga click en el boton se realicen las llamadas a la API de Marvel
    boton.addEventListener("click", async () => {
        // en caso de no haber nada escrito en el input se muestra un mensaje de error y igual eliminamos espacios en blanco
        let nombre = input.value.trim();
        if (nombre === "") {
            alert("Ingresa un nombre de personaje para buscar");
            return;
        }

        // esperamos que el resultado de la llamada a la API de Marvel sea correcto en getAnyCharacterWithName al dejar el nombre ingresado en el input
        const json = await getAnyCharacterWithName(nombre);
        // lo obtenido lo guardamos en la variable personajes
        const personajes = json.data.results;

        // si no se encuentran personajes con ese nombre, se muestra un mensaje de error
        if (personajes.length === 0) {
            alert("No se encontró ningún personaje con ese nombre.");
            return;
        }

        // del personaje que se quiere mostrar se toma el primero
        const personaje = personajes[0]; 
        // se construye la función construirDetalle del personaje seleccionado
        construirDetalle(personaje);
    });

  // función que obtiene los personajes de acuerdo asu nombre en este caso reciibiendo como parametro el nombre del personaje
  function getAnyCharacterWithName(name) {
    //primero guardamos el url de la API de Marvel para obtener los personajes con el nombre ingresado agregando &name=${name} al final
    const url = `https://gateway.marvel.com:443/v1/public/characters?ts=${timestamp}&apikey=${apiKey}&hash=${hashValue}&name=${name}`;
    // se realiza la llamada a la API de Marvel y se devuelve el json de la respuesta
    return fetch(url)

      // se verifica si la respuesta es correcta y se devuelve el json
      .then((response) => {
        if (!response.ok) throw new Error("Error en la respuesta de la API");
        return response.json();
      })
      .then((json) => json);
  }

  // función general para construir una ventana con la información detalla de un personaje, se recibe como parametro el personaje que se quiera ver
  function construirDetalle(personaje) {
    // se crea un elemento div para guardar la ventana con la información detallada y se agrega al final del body
    let overlay = document.createElement("div");
    overlay.className = "overlay";
    document.body.appendChild(overlay);

    // se crea un elemento div para guardar el contenido de la ventana con la información detallada
    let contenidoDetalle = document.createElement("div");
    contenidoDetalle.className = "contenidoDetalle";
    overlay.appendChild(contenidoDetalle);

    // se crea un elemento button para cerrar la ventana con la información detallada
    let btnCerrarDetalle = document.createElement("button");
    btnCerrarDetalle.className = "btnCerrarDetalle";
    btnCerrarDetalle.textContent = "←";
    contenidoDetalle.appendChild(btnCerrarDetalle);

    // se crea un elemento h1 para mostrar el nombre del personaje
    let tituloDetalle = document.createElement("h1");
    tituloDetalle.className = "tituloDetalle";
    tituloDetalle.textContent = personaje.name;
    contenidoDetalle.appendChild(tituloDetalle);

    // se crea un elemento img para mostrar la imagen del personaje
    let imagenDetalle = document.createElement("img");
    imagenDetalle.className = "imagenDetalle";
    imagenDetalle.src = `${personaje.thumbnail.path}.${personaje.thumbnail.extension}`;
    contenidoDetalle.appendChild(imagenDetalle);


    // Por cada cosa que se quiera ver hacemos elementos (series, comics, stories, eventos)

    // Se crean los elementos de la información de series
    let h1Series = document.createElement("h2");
    h1Series.className = "h2Titulos";
    h1Series.textContent = "Series";
    contenidoDetalle.appendChild(h1Series);

    // se crea un elemento div para guardar el contenedor de la información de series y ayudar a realizar el grid
    let contenedorSeries = document.createElement("div");
    contenedorSeries.className = "contenedorElementos";
    contenidoDetalle.appendChild(contenedorSeries);

    // se crea un elemento ul para guardar la lista de series
    let ulInfoSeries = document.createElement("ul");
    ulInfoSeries.className = "ulInfoSeries";
    contenedorSeries.appendChild(ulInfoSeries);

    // realización de una condición para que se muestre un mensaje de error si no hay series
    if (personaje.series.items.length === 0) {
      // en caso de que no haya series, crea un elemento li para mostrar un mensaje de error
      let liInfoSeries = document.createElement("li");
      liInfoSeries.className = "liInfoSeries";
      liInfoSeries.textContent = "No hay series";
      ulInfoSeries.appendChild(liInfoSeries);
    } else {
      //caso contrario, recorremos las series donde aparezca el personaje y creamos un li para cada una de ellas
      for (let series of personaje.series.items) {
        let liInfoSeries = document.createElement("li");
        liInfoSeries.className = "liInfoSeries";
        liInfoSeries.textContent = series.name;
        ulInfoSeries.appendChild(liInfoSeries);
      }
    }
    // /series

    // Se crean los elementos de la información de comics
    let h1Comics = document.createElement("h2");
    h1Comics.className = "h2Titulos";
    h1Comics.textContent = "Comics";
    contenidoDetalle.appendChild(h1Comics);

    // se crea un elemento div para guardar el contenedor de la información de comics y ayudar a realizar el grid
    let contenedorComics = document.createElement("div");
    contenedorComics.className = "contenedorElementos";
    contenidoDetalle.appendChild(contenedorComics);

    // se crea un elemento ul para guardar la lista de comics
    let ulInfoComics = document.createElement("ul");
    ulInfoComics.className = "ulInfoComics";
    contenedorComics.appendChild(ulInfoComics);

    // realización de una condición para que se muestre un mensaje de error si no hay comics
    if (personaje.comics.items.length === 0) {
      // en caso de que no haya comics, crea un elemento li para mostrar un mensaje de error
      let liInfoComics = document.createElement("li");
      liInfoComics.className = "liInfoComics";
      liInfoComics.textContent = "No hay comics";
      ulInfoComics.appendChild(liInfoComics);
    } else {
      //caso contrario, recorremos las comics donde aparezca el personaje y creamos un li para cada una de ellas
      for (let comics of personaje.comics.items) {
        let liInfoComics = document.createElement("li");
        liInfoComics.className = "liInfoComics";
        liInfoComics.textContent = comics.name;
        ulInfoComics.appendChild(liInfoComics);
      }
    }
    // /comics

    // Se crean los elementos de la información de stories
    let h1Stories = document.createElement("h2");
    h1Stories.className = "h2Titulos";
    h1Stories.textContent = "Stories";
    contenidoDetalle.appendChild(h1Stories);

    // se crea un elemento div para guardar el contenedor de la información de stories y ayudar a realizar el grid
    let contenedorStories = document.createElement("div");
    contenedorStories.className = "contenedorElementos";
    contenidoDetalle.appendChild(contenedorStories);

    // se crea un elemento ul para guardar la lista de stories
    let ulInfoStories = document.createElement("ul");
    ulInfoStories.className = "ulInfoStories";
    contenedorStories.appendChild(ulInfoStories);

    // realización de una condición para que se muestre un mensaje de error si no hay stories
    if (personaje.stories.items.length === 0) {
      // en caso de que no haya stories, crea un elemento li para mostrar un mensaje de error
      let liInfoStories = document.createElement("li");
      liInfoStories.className = "liInfoStories";
      liInfoStories.textContent = "No hay stories";
      ulInfoStories.appendChild(liInfoStories);
    } else {
      //caso contrario, recorremos las stories donde aparezca el personaje y creamos un li para cada una de ellas
      for (let stories of personaje.stories.items) {
        let liInfoStories = document.createElement("li");
        liInfoStories.className = "liInfoStories";
        liInfoStories.textContent = stories.name;
        ulInfoStories.appendChild(liInfoStories);
      }
    }
    // /stories

    // Se crean los elementos de la información de eventos
    let h1Eventos = document.createElement("h2");
    h1Eventos.className = "h2Titulos";
    h1Eventos.textContent = "Eventos";
    contenidoDetalle.appendChild(h1Eventos);

    // se crea un elemento div para guardar el contenedor de la información de eventos y ayudar a realizar el grid
    let contenedorEventos = document.createElement("div");
    contenedorEventos.className = "contenedorElementos";
    contenidoDetalle.appendChild(contenedorEventos);

    // se crea un elemento ul para guardar la lista de eventos
    let ulInfoEventos = document.createElement("ul");
    ulInfoEventos.className = "ulInfo";
    contenedorEventos.appendChild(ulInfoEventos);

    // realización de una condición para que se muestre un mensaje de error si no hay eventos
    if (personaje.events.items.length === 0) {
      // en caso de que no haya eventos, crea un elemento li para mostrar un mensaje de error
      let liInfoEventos = document.createElement("li");
      liInfoEventos.className = "liInfoEventos";
      liInfoEventos.textContent = "No hay eventos";
      ulInfoEventos.appendChild(liInfoEventos);
    } else {
      //caso contrario, recorremos las eventos donde aparezca el personaje y creamos un li para cada una de ellas
      for (let eventos of personaje.events.items) {
        let liInfoEventos = document.createElement("li");
        liInfoEventos.className = "liInfoEventos";
        liInfoEventos.textContent = eventos.name;
        ulInfoEventos.appendChild(liInfoEventos);
      }
    }

    // /eventos

    // para cerrar la ventana con la información detallada se agrega un evento listener para que cuando se haga click en el boton se elimine el elemento overlay y se regrese a la pantalla principal
    btnCerrarDetalle.addEventListener("click", function () {
      document.body.removeChild(overlay);
    });
  }

  

  // Llamamos a la función showData() para mostrar los personajes generales
  showData();
  //showAnyCharacter();

  // para poder agregar estilos a la pagina se crea un elemento script y se agrega al head del documento html
  let scriptEstrilo = document.createElement("script");
  scriptEstrilo.src = "estilo.js";
  document.head.appendChild(scriptEstrilo);
};
