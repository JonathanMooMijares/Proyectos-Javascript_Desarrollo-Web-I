//Nombre: Jonathan Eduardo Moo Mijares
//Fecha: 24/10/2025
//Descripción: Ejercicio de Javascript: Mostrar todos las peliculas con Async/Await

// funcion para asegurar que todo en el html este cargado
window.onload = function () {
  // para poder agregar estilos a la pagina se crea un elemento script y se agrega al head del documento html
  let scriptEstrilo = document.createElement("script");
  scriptEstrilo.src = "estilo.js";
  document.head.appendChild(scriptEstrilo);

  // creacion de elementos generales para la página, h1, divs, input y botones
  // titulo
  let titulo = document.createElement("h1");
  titulo.className = "titulo";
  titulo.textContent = "Películas más populares";
  document.body.appendChild(titulo);

  // div para contener todos lo elementos de la página
  let contenedor = document.createElement("div");
  contenedor.className = "contenedor";
  document.body.appendChild(contenedor);

  // creacion de elementos para realizar la busqueda de las películas
  // div para contener el input
  let inputContenedor = document.createElement("div");
  inputContenedor.className = "inputContenedor";
  inputContenedor.placeholder = "Ingresa un nombre de la película";
  contenedor.appendChild(inputContenedor);

  // input para ingresar el nombre de la película a buscar
  let input = document.createElement("input");
  input.className = "input";
  input.type = "text";
  input.placeholder = "Ingresa un nombre de película";
  inputContenedor.appendChild(input);

  // boton para realizar la busqueda
  let boton = document.createElement("button");
  boton.className = "boton";
  boton.textContent = "Buscar";
  inputContenedor.appendChild(boton);

  // div para contener las tarjetas de los películas populares y más nuevas
  let contenedorTarjetas = document.createElement("div");
  contenedorTarjetas.className = "contenedorTarjetas";
  contenedor.appendChild(contenedorTarjetas);

  // Datos de autenticación
  // en este caso colocamos el token en una variable para poder usarlo más facilmente
  const tokenTMBD =
    "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjNTI4ZTk5MDAyODg0MTBiZTE2NDQxZjg0ZGRjNjZhYiIsIm5iZiI6MTc2MTk0MTQ3NS44NDMwMDAyLCJzdWIiOiI2OTA1MTdlMzJhMDI2NjgyMTU0NjM0MjkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.EJvfwIhEe9UWxzHMb2xuWbEpXK1bYR3oRjypv0FXFzE"; // Reemplaza con tu token de acceso TMDB (v4)
  // de igual manera, para dar más legibilidad, ponemos la base de para consultar la API de TMDB en una variable para poder usarla más facilmente

  // en una variable definimos la petición para solicitar la información y sea más facil de leer
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${tokenTMBD}`,
    },
  };

  // mediante el token que nos proporcionó TMDB al ingresar y su URL de API, podemos obtener los datos de la API de TMDB
  const baseUrlApi = "https://api.themoviedb.org/3";
  const baseUrlImagenes = `https://image.tmdb.org/t/p/w500`;

  // definimos una variable contador para controlar las páginas
  let contador = 1;

  // Función creada para mostrar los datos de los películas populares y más nuevas
  async function showData() {
    // intentamos obtener los datos de los películas populares y más nuevas usando la función getNewestMovies
    try {
      // al desplegar la funcion se tiene que esperar que la función getNewestMovies se complete y mande los 100 personejes
      const json = await getNewestMovies();
      // lo obtenido lo guardamos en la variable peliculas
      const peliculas = json.results;

      // para mostrar las peiiuclas de la sección de populares se llama a la función construirPeliculasPopulares recibiendo como argumento el resultado de los esperado en la función getNewestMovies
      construirPeliculasPopulares(peliculas);

      //PARA CARGAR MÁS PELICULAS
      // creamos un boton que nos ayudará a cargar más películas después de que se muestre la pagina 1 de las películas populares
      let btnMasPeliculas = document.createElement("button");
      btnMasPeliculas.className = "btnMasPeliculas";
      btnMasPeliculas.innerHTML = "&#129091;"; // el ícono de la flecha hacia abajo se usa para indicar que se puede cargar más películas
      document.body.appendChild(btnMasPeliculas);
      // para que el boton haga algo, se agrega un evento listener que cuando se haga click en el boton aumente el contador para las páginas y llama a la función getNewestMoviesExtra que se encargará de obtener las películas de la siguiente página
      btnMasPeliculas.addEventListener("click", async function () {
        // aumentamos el contador de páginas
        contador++;

        // llamamos a la función getNewestMoviesExtra que se encargará de obtener las películas de la siguiente página y lo guardamos en la variable json
        const json = await getNewestMoviesExtra();
        // lo obtenido lo guardamos en la variable peliculas y así obtenemos las películas de la siguiente página
        const peliculas = json.results;
        construirPeliculasPopulares(peliculas);
      });

      // si no se encuentran personajes, se muestra un mensaje de error
    } catch (err) {
      console.error(err);
      alert(
        "Ocurrió un error al cargar los datos. Verifica tus llaves o hash."
      );
    }
  }

  // Función que obtiene los personajes generales
  function getNewestMovies() {
    // se construye la url para obtener las películas populares usando la URL de la API de TMDB, poniendo los valores de la autenticación y el límite de resultados
    const url = `${baseUrlApi}/movie/popular?language=es-MX&page=1`;
    // para el tema de autenticación, se usa el token que nos proporcionó TMDB al ingresar y su URL de API guardados en options para que la llamada a la API de TMDB se realice con éxito
    return (
      fetch(url, options)
        // se verifica si la respuesta es correcta y se devuelve el json
        .then((response) => {
          if (!response.ok)
            throw new Error("Error en la respuesta de la API TMDB");
          return response.json();
        })
        .then((json) => json)
    );
  }

  // función similara a la anterior pero para obtener las películas de la siguiente página usando el contador para controlar las páginas
  function getNewestMoviesExtra() {
    // se construye la url para obtener las películas populares usando la URL de la API de TMDB, poniendo los valores de la autenticación y el límite de resultados y el contador para controlar las páginas
    const url = `${baseUrlApi}/movie/popular?language=es-MX&page=${contador}`;
    // para el tema de autenticación, se usa el token que nos proporcionó TMDB al ingresar y su URL de API guardados en options para que la llamada a la API de TMDB se realice con éxito
    return (
      fetch(url, options)
        // se verifica si la respuesta es correcta y se devuelve el json
        .then((response) => {
          if (!response.ok)
            throw new Error("Error en la respuesta de la API TMDB");
          return response.json();
        })
        .then((json) => json)
      );
    }
    
    // función para obtener los detalles de una película a base de su id
    function getDetallePeliculas(idmovie) {
      // se construye la url para obtener los detalles de una película a base de su id usando la URL de la API de TMDB y la opcion movie, poniendo los valores de la autenticación y recibiendo el id de la película
      const url = `${baseUrlApi}/movie/${idmovie}?&language=es-MX`;
      // para el tema de autenticación, se usa el token que nos proporcionó TMDB al ingresar y su URL de API guardados en options para que la llamada a la API de TMDB se realice con éxito
      return fetch(url, options)
        // se verifica si la respuesta es correcta y se devuelve el json
        .then((response) => {
          if (!response.ok)
            throw new Error("Error en la respuesta de la API TMDB");
          return response.json();
        })
        .then((json) => json);
    }

    // función que obtiene las películas de acuerdo a su nombre
  async function getMovieByName(nombrePeli) {
    // se construye la url para obtener las películas de acuerdo a su nombre usando la URL de la API de TMDB y la opcion search/movie, poniendo los valores de la autenticación y el límite de resultados y el nombre de la película
    const url = `${baseUrlApi}/search/movie?query=${nombrePeli}&language=es-MX&page=1`;
    // se realiza la llamada a la API de TMDB y se devuelve el json de la respuesta
    const response = await fetch(url, options);
    const json = await response.json();
    return json.results;
  }

  // se crea un elemento ul para guardar las sugerencias de las películas
  let listaSugerencias = document.createElement("ul");
  listaSugerencias.className = "listaSugerencias";
  inputContenedor.appendChild(listaSugerencias);

  // creamos una bandera para que cheque si hay una búsqueda en proceso, y así evitar multiples busquedas
  let bandera = false;
  
  // se agrega un evento listener para la entrada del usuario en el input para que cuando se ingrese el nobmre de la película se realicen las llamadas a la API de TMDB
  input.addEventListener("keyup", async () => {
    // en caso de haber una búsqueda en proceso se evita realizar otra
    if (bandera) return;
    // limpiamos las sugerencias anteriores
    listaSugerencias.innerHTML = "";
    // obtenemos el valor del input y lo limpiamos con .trim() para eliminar espacios en blanco al principio y final
    let texto = input.value.trim();
    
    // evitamos llamadas con poco texto en este caso se tendrá que ingresar al menos 4 caracteres
    if (texto.length < 4) return;

    //cuano haya una búsqueda en proceso se pone en true para evitar realizar otra hasta que termine
    bandera = true;

    // se realizan las llamadas a la API de TMDB para obtener los películas con el nombre ingresado, esperando que las iniciales puedan ser tomadas como un filtro para que solo se devuelvan los películas que comienzan con el nombre ingresado
    const resultados = await getMovieByName(texto);

    //cuando termine la búsqueda se pone en false para permitir realizar otras busquedas, todo despues de los datos recibidos en "resultados
    bandera = false;

    // si no se encuentran películas con ese nombre, se muestra un mensaje de error en la lista de sugerencias
    if (resultados.length === 0) {
      let li = document.createElement("li");
      li.className = "liSugerencia";
      li.textContent = "No hay películas con ese nombre";
      listaSugerencias.appendChild(li);
    }

    //usando un for of se recorren los películas que tengan esa inicial y se crean li para cada uno de ellos
    for (let movie of resultados) {

      // se crea un li para cada uno de los películas obtenidos dentro de resultados
      let li = document.createElement("li");
      li.className = "liSugerencia";
      li.textContent = movie.title;
      listaSugerencias.appendChild(li);

      // y al momento de hacer click en el li el valor que tendrá el input será el nombre del película seleccionado
      li.addEventListener("click", () => {
        // se limpia la lista de sugerencias anteriores
        listaSugerencias.innerHTML = "";
        input.value = movie.title;
        // se agrega un atributo dataset a el input para que cuando se hace click en el li se pueda obtener el id del película seleccionado
        input.dataset.selectedId = movie.id;
      });
    }
  });

  // con el boton para obtener los personajes creamos un evento listener para que cuando se haga click en el boton se realicen las llamadas a la API de TMDB
  boton.addEventListener("click", async () => {
    // en caso de no haber nada escrito en el input se muestra un mensaje de error y igual eliminamos espacios en blanco
    let nombre = input.value.trim();
    if (nombre === "") {
      alert("Ingresa un nombre de personaje para buscar");
      return;
    }

    // esperamos que el nombre de la película sea correcto en getMovieByName al dejar el nombre ingresado en el input
    const resultados = await getMovieByName(nombre);

    // si no se encuentran personajes con ese nombre, se muestra un mensaje de error
    if (resultados.length === 0) {
      alert("No se encontró ningún personaje con ese nombre.");
      return;
    }

    // del película que se quiere mostrar se toma el primero y se guarada en la variable movie
    const movie = resultados[0];
    // para obtener el id del película se usa el id de la variable movie y lo guardamos en una variable
    const idMovie = movie.id;

    // para poder obtener la información completa de cada una de las peliculas pasamos como argumento el id de la película y llamamos a la función getDetallePeliculas 
    // función que obtiene los detalles de una película a base de su id y lo guardamos en la variable jsonMovieDetalle
    const jsonMovieDetalle = await getDetallePeliculas(idMovie);

    // una vez obtiene la información completa de la película se llama a la función construirDetalle que se encargará de mostrar la información detallada
    construirDetalle(jsonMovieDetalle);
  });

  // función general para construri las tarjetas de inicio de cada una de las películas populares
  function construirPeliculasPopulares(peliculas) {
    // Recorremos todos los personajes con un for of devueltos para poder mostrarlos cada uno en una tarjetra dentro de la página
    for (let movie of peliculas) {
      // creamos un elemento div general donde estará el contenido de cada tarjeta
      let contenidoTarjetas = document.createElement("div");
      contenidoTarjetas.className = "contenidoTarjetas";
      contenedorTarjetas.appendChild(contenidoTarjetas);

      // creamos un elemento h2 donde estará el titulo de cada tarjeta
      let tituloConttarjeta = document.createElement("h2");
      tituloConttarjeta.className = "tituloConttarjeta";
      // en este caso el titulo h2 tendrá el nombre del personaje obtenido por el json
      tituloConttarjeta.textContent = movie.title;

      // creamos un elemento img donde estará la imagen de cada tarjeta
      let imagenConttarjeta = document.createElement("img");
      imagenConttarjeta.className = "imagenConttarjeta";
      // en este caso la imagen se obtiene del json y combinando la baseUrlImagenes con el path de la imagen
      imagenConttarjeta.src = movie.poster_path
        ? baseUrlImagenes + movie.poster_path
        //en caso de que no exista una imagen se usa la imagen noDisponible.jpg
        : "./noDisponible.jpg";

      // añadimos el elemento h2 y el img a la div contenidoTarjetas
      contenidoTarjetas.appendChild(tituloConttarjeta);
      contenidoTarjetas.appendChild(imagenConttarjeta);

      // para mostrar un poco de información sobre la película se crean dos elementos h3 y p donde se muestra el año de lanzamiento
      //tituloEstreno
      let tituloEstreno = document.createElement("h3");
      tituloEstreno.className = "tituloEstreno";
      tituloEstreno.textContent = "Año de Lanzamiento";
      contenidoTarjetas.appendChild(tituloEstreno);

      // fecha
      let fechaEstreno = document.createElement("p");
      fechaEstreno.className = "fechaEstreno";
      fechaEstreno.textContent = movie.release_date.split("-")[0]; //usamos split("-") para separar solo el año de la fecha
      contenidoTarjetas.appendChild(fechaEstreno);

      // ahora para mostrar la información detallada de cada personaje, se crea un evento click para que cuando se haga click en la tarjeta se muestre la información detallada
      contenidoTarjetas.addEventListener("click", async function () {
        // para obtener la mayor información posible, hacemos una llamda a la función getDetallePeliculas que se encargará de obtener la información completa de cada pelicula
        // recibiendo como argumento el id de la película para que haga la busqueda mediante el id y lo guardamos en la variable jsonMovieDetalle
        const jsonMovieDetalle = await getDetallePeliculas(movie.id);

        // una vez obtiene la información completa de la película se llama a la función construirDetalle que se encargará de mostrar la información detallada
        construirDetalle(jsonMovieDetalle);
      });
    }
  }

  // función general para construir una ventana con la información detalla de una pelicula, se recibe como parametro el json de la película que se quiere ver
  function construirDetalle(movie) {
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

    // se crea un elemento h1 para mostrar el nombre del película
    let tituloDetalle = document.createElement("h1");
    tituloDetalle.className = "tituloDetalle";
    tituloDetalle.textContent = movie.title;
    contenidoDetalle.appendChild(tituloDetalle);

    // se crea un elemento img para mostrar la imagen del película
    let imagenDetalle = document.createElement("img");
    imagenDetalle.className = "imagenDetalle";
    imagenDetalle.src = movie.backdrop_path
    //en caso de que no exista una imagen se usa la imagen del poster_path o la imagen noDisponible.jpg, si existe usa el backdrop_path
      ? baseUrlImagenes + movie.backdrop_path
      : baseUrlImagenes + movie.poster_path || "./noDisponible.jpg";
    contenidoDetalle.appendChild(imagenDetalle);

    // CREACIÓN DEL CONTENIDO DE LOS DETALLES DE LA PELICULA

    // REVIEW DE LA PELICULA
    // se crea los elementos de la información de review de la película
    let h2Review = document.createElement("h2");
    h2Review.className = "h2Titulos";
    h2Review.textContent = "Review de la pelicula";
    contenidoDetalle.appendChild(h2Review);

    let overviewPeli = document.createElement("p");
    overviewPeli.className = "overviewPeli";
    overviewPeli.textContent = movie.overview || "Sin descripción disponible."; // no existe una descripción de la película, se usa pone el mensaje de no disponible
    contenidoDetalle.appendChild(overviewPeli);

    // /REVIEW DE LA PELICULA

    // CREACIÓN DE BLOQUES DE COLUMNAS 1.-
    let contenedorColumnasUno = document.createElement("div");
    contenedorColumnasUno.className = "contenedorColumnas";
    contenidoDetalle.appendChild(contenedorColumnasUno);

    // COLUMNA 1 - GÉNEROS
    // se crean los elementos de la información de géneros de la película
    let contenedorElemGenres = document.createElement("div");
    contenedorColumnasUno.appendChild(contenedorElemGenres);

    // Se crean el elemento h2 para mostrar el título de la columna de géneros
    let h2Genres = document.createElement("h2");
    h2Genres.className = "h2Titulos";
    h2Genres.textContent = "Géneros";
    contenedorElemGenres.appendChild(h2Genres);

    // se crea un elemento div para guardar el contenedor de la información de los géneros y ayudar a realizar el grid
    let contenedorGenres = document.createElement("div");
    contenedorGenres.className = "contenedorElementos";
    contenedorElemGenres.appendChild(contenedorGenres);

    // se crea un elemento ul para guardar la lista de géneros
    let ulInfoGenres = document.createElement("ul");
    ulInfoGenres.className = "ulGenres";
    contenedorGenres.appendChild(ulInfoGenres);

    // recorremos las géneros de la película y creamos un li para cada uno de ellos y poder mostrarlos en la columna
    for (let genre of movie.genres) {
      let liInfoStories = document.createElement("li");
      liInfoStories.className = "liInfoStories";
      liInfoStories.textContent = genre.name;
      ulInfoGenres.appendChild(liInfoStories);
    }

    // /COLUMNA 1 - GÉNEROS

    // COLUMNA 2 - FECHA DE LANZAMIENTO

    // se crean los elementos de la información de fecha de lanzamiento de la película
    let contenedorElemReleaseDate = document.createElement("div");
    contenedorColumnasUno.appendChild(contenedorElemReleaseDate);

    // Se crean el elemento h2 para mostrar el título de la columna de fecha de lanzamiento
    let h2ReleaseDate = document.createElement("h2");
    h2ReleaseDate.className = "h2Titulos";
    h2ReleaseDate.textContent = "Fecha de estreno";
    contenedorElemReleaseDate.appendChild(h2ReleaseDate);

    // se crea un elemento ul para guardar la lista de fechas de lanzamiento
    let ulReleaseDate = document.createElement("ul");
    ulReleaseDate.className = "ulInfo";
    contenedorElemReleaseDate.appendChild(ulReleaseDate);

    // recorremos las fechas de lanzamiento de la película y creamos un li para cada una de ellas y poder mostrarlos en la columna
    let liReleaseDate = document.createElement("li");
    liReleaseDate.className = "liInfo";
    liReleaseDate.textContent = movie.release_date
    // si la fecha de lanzamiento existe se crea un li con el año, mes y día de la fecha de lanzamiento y lo separamos con .split("-") para separar el año, el mes y el día y sea mas estetico
      ? movie.release_date.split("-")[2] +
        " - " +
        movie.release_date.split("-")[1] +
        " - " +
        movie.release_date.split("-")[0]
        //si no existe la fecha de lanzamiento se usa el mensaje de no disponible
      : "Sin fecha disponible.";
    contenedorElemReleaseDate.appendChild(liReleaseDate);

    // /COLUMNA 2 - FECHA DE LANZAMIENTO
    // /CREACIÓN DE BLOQUES DE COLUMNAS 1.-

    // CREACIÓN DE BLOQUES DE COLUMNAS 2.-
    let contenedorColumnasDos = document.createElement("div");
    contenedorColumnasDos.className = "contenedorColumnas";
    contenidoDetalle.appendChild(contenedorColumnasDos);

    // COLUMNA 1 - PRESUPUESTO
    let contenedorElemBudget = document.createElement("div");
    contenedorColumnasDos.appendChild(contenedorElemBudget);

    // Se crean el elemento h2 para mostrar el título de la columna de presupuesto
    let h2Budget = document.createElement("h2");
    h2Budget.className = "h2Titulos";
    h2Budget.textContent = "Presupuesto";
    contenedorElemBudget.appendChild(h2Budget);

    // se crea un elemento ul para guardar la lista de presupuestos
    let ulBudget = document.createElement("ul");
    ulBudget.className = "ulInfo";
    contenedorElemBudget.appendChild(ulBudget);

    // mostramos el presupuesto de la película en la columna
    let liBudget = document.createElement("li");
    liBudget.className = "liInfo";
    liBudget.textContent = movie.budget
    // si el presupuesto existe se crea un li con el presupuesto y lo separamos con .toLocaleString("en-US") para que sea mas estetico y entendible
      ? "$ " + movie.budget.toLocaleString("en-US")
      //si no existe el presupuesto se usa el mensaje de no disponible
      : "Sin presupuesto disponible.";
    ulBudget.appendChild(liBudget);

    // /COLUMNA 1 - PRESUPUESTO

    // COLUMNA 2 - INGRESOS RECAUDADOS
    let contenedorElemRevenue = document.createElement("div");
    contenedorColumnasDos.appendChild(contenedorElemRevenue);

    // Se crean el elemento h2 para mostrar el título de la columna de ingresos recaudados
    let h2Revenue = document.createElement("h2");
    h2Revenue.className = "h2Titulos";
    h2Revenue.textContent = "Ingresos Recaudados";
    contenedorElemRevenue.appendChild(h2Revenue);

    // se crea un elemento ul para guardar la lista de ingresos recaudados
    let ulRevenue = document.createElement("ul");
    ulRevenue.className = "ulInfo";
    contenedorElemRevenue.appendChild(ulRevenue);

    // mostramos el ingresos recaudados de la película en la columna
    let liRevenue = document.createElement("li");
    liRevenue.className = "liInfo";
    liRevenue.textContent = movie.revenue
    // si el ingresos recaudados existe se crea un li con el ingresos recaudados y lo separamos con .toLocaleString("en-US") para que sea mas estetico y entendible
      ? "$ " + movie.revenue.toLocaleString("en-US")
      //si no existe el ingresos recaudados se usa el mensaje de no disponible
      : "Sin ingresos disponibles.";
    ulRevenue.appendChild(liRevenue);
    // /COLUMNA 2 - INGRESOS RECAUDADOS
    // /CREACIÓN DE BLOQUES DE COLUMNAS 2.-

    // Puntaje de la película
    // se crean los elementos de la información de puntaje de la película
    let contenedorElemScore = document.createElement("div");
    contenedorElemScore.className = "contenedorElemScore";
    contenidoDetalle.appendChild(contenedorElemScore);

    // Se crean el elemento h2 para mostrar el título de la columna de puntaje
    let h2Score = document.createElement("h2");
    h2Score.className = "h2Titulos";
    h2Score.textContent = "Puntuación";
    contenedorElemScore.appendChild(h2Score);

    // se crea un elemento ul para guardar la lista de puntajes
    let ulScore = document.createElement("ul");
    ulScore.className = "ulInfo";
    contenedorElemScore.appendChild(ulScore);
    
    // mostramos el puntaje de la película en la columna
    let liScore = document.createElement("li");
    liScore.className = "liInfo";
    liScore.textContent =
    // combinamos el puntaje de la película con el número de votos y se crea un li con el resultado y lo separamos con .toLocaleString("en-US") para que sea mas estetico y entendible
      movie.vote_average +
      "/10 (" +
      movie.vote_count.toLocaleString("en-US") +
      " votos)";
    contenedorElemScore.appendChild(liScore);
    // /Puntaje de la película

    // CASAS PRODUCTORAS
    // se crean los elementos de la información de casas productoras de la película
    let contenedorElemCompanies = document.createElement("div");
    contenedorElemCompanies.className = "contenedorElemCompanies";
    contenidoDetalle.appendChild(contenedorElemCompanies);

    // Se crean el elemento h2 para mostrar el título de la columna de casas productoras
    let h2Companies = document.createElement("h2");
    h2Companies.className = "h2Titulos";
    h2Companies.textContent = "Casas Productoras";
    contenedorElemCompanies.appendChild(h2Companies);

    // se crea un elemento div para guardar el contenedor de la información de casas productoras y ayudar a realizar el grid
    let contenedorCompanies = document.createElement("div");
    contenedorCompanies.className = "contenedorCompanies";
    contenedorElemCompanies.appendChild(contenedorCompanies);

    // se crea un elemento div para guardar el contener las imagenes de las casas productoras
    let contenedorCompanieTarj = document.createElement("div");
    contenedorCompanieTarj.className = "contenedorCompanieTarj";
    contenedorCompanies.appendChild(contenedorCompanieTarj);

    // realizamos un for of para recorrer las casas productoras de la película y poder acceder a los daos de cada una de ellas
    for (let company of movie.production_companies) {
      // por cada company se crea un elemento img para mostrar la imagen de la casa productora
      let logoCompany = document.createElement("img");
      logoCompany.className = "logoCompany";
      logoCompany.src = company.logo_path 
      // en caso de que no exista una imagen se usa la imagen noDisponible.jpg y si existe usa el logo_path de la casa productora combinandolo con la baseUrlImagenes
        ? baseUrlImagenes + company.logo_path
        : "./noDisponible.jpg";
        // para las que no tienen imagen, al momeneto de pasar el cursos por la imagen se muestra el nombre de la casa productora
      logoCompany.title = company.name;
      contenedorCompanieTarj.appendChild(logoCompany);
    }

    // /CASAS PRODUCTORAS


    // para cerrar la ventana con la información detallada se agrega un evento listener para que cuando se haga click en el boton se elimine el elemento overlay y se regrese a la pantalla principal
    btnCerrarDetalle.addEventListener("click", function () {
      document.body.removeChild(overlay);
    });
  }

  // Llamamos a la función showData() para mostrar los personajes generales
  showData();
};
