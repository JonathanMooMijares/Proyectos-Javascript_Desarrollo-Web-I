//Nombre: Jonathan Eduardo Moo Mijares
//Fecha: 22/11/2025
//Descripción: Ejercicio de Javascript: Mostrar todos las peliculas usando AJAX XMLHttpRequest en la aplicacion web hecha con la API de TMDB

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

 // Función creada para mostrar los datos de las películas populares y que ayude a actualizar la página siguiente de las películas populares
function showData() {
      // intentamos obtener los datos de los películas populares y más nuevas usando la función getNewestMovies
  try {
    // mandamos a llamar a la función que traerá todos los datos de las películas populares 
    getNewestMovies();

    //PARA CARGAR MÁS PELICULAS
    // creamos un boton que nos ayudará a cargar más películas después de que se muestre la pagina 1 de las películas populares
    let btnMasPeliculas = document.createElement("button");
    btnMasPeliculas.className = "btnMasPeliculas";
      btnMasPeliculas.innerHTML = "&#129091;"; // el ícono de la flecha hacia abajo se usa para indicar que se puede cargar más películas
    document.body.appendChild(btnMasPeliculas);
    // para que el boton haga algo, se agrega un evento listener que cuando se haga click en el boton aumente el contador para las páginas y llama a la función getNewestMoviesExtra
    btnMasPeliculas.addEventListener("click", function () {
      // aumentamos el contador de páginas
      contador++;
      //lllamamos a la función getNewestMoviesExtra que se encargará de obtener las películas de la siguiente página para mostrar
      getNewestMoviesExtra();
    });
    
    // si no se encuentran personajes, se muestra un mensaje de error
  } catch (err) {
    console.error(err);
    alert("Ocurrió un error al cargar los datos. Verifica tus llaves o hash.");
  }
}


 // Función que obtiene las peliculas de la sección de mejor calificadas usando AJAX 
function getNewestMovies() {
  // creamos un objeto XMLHttpRequest para hacer la petición con AJAX
  const http = new XMLHttpRequest();
  // se construye la url para obtener las películas mejores calificadas usando la URL de la API de TMDB
  const url = `${baseUrlApi}/movie/top_rated?language=es-MX&page=1`;

  // configuramos la petición AJAX con los elementos de "Get" para pedir, la url para acceder a la API y true para que sea asíncrono
  http.open("GET", url, true);
  // agregamos los headers necesarios para la autenticación, usando nuestra variable options definida anteriormente
  http.setRequestHeader("Authorization", options.headers.Authorization);
  // agregamos el header "accept" para especificar el formato de la respuesta y recibir json
  http.setRequestHeader("accept", "application/json");

  // definimos una función que se ejecutará cada que sea cambiado el estado de la petición AJAX
  http.onreadystatechange = function () {
    // si la petición está completa y el estado es 4 (completado)
    if (http.readyState === 4) {
      // si la respuesta es exitosa (código 200)
      if (http.status === 200) {
        // convertimos el texto de la respuesta en un objeto json para poder manupularla
        const json = JSON.parse(http.responseText);
        // uva vez con el json obtenido para obtener las películas de la sección de mejor calificadas sacamos el arreglao con un result
        const peliculas = json.results;
        // para construir la tarjeta de las peliculas llamamos a la función que se encarga de construirlas y le enviamos como argmumento todo el arreglo de peliculas obtenidos.
        construirPeliculasPopulares(peliculas);

        // si no se encuentran personajes, se muestra un mensaje de error
      } else {
        console.error("Error en la respuesta de la API TMDB");
        alert("Error al obtener los datos de la API");
      }
    }
  };

  // enviamos la petición realaizada para que se comience
  http.send();
}


// Función que obtiene las películas mejor calificadas de páginas adicionales usando AJAX clásico
function getNewestMoviesExtra() {
  // se crea un objeto XMLHttpRequest para realizar la petición AJAX
  const http = new XMLHttpRequest();
  // se construye la url para obtener las siguientes páginas de películas mejor calificadas,
  // usando la variable contador para indicar el número de página
  const url = `${baseUrlApi}/movie/top_rated?language=es-MX&page=${contador}`;

  // configuramos la petición AJAX con método GET, la url de consulta y true para hacerlo asíncrono
  http.open("GET", url, true);
  // agregamos el header de autorización usando nuestra variable options previamente definida
  http.setRequestHeader("Authorization", options.headers.Authorization);
  // agregamos el header accept para indicar que esperamos una respuesta JSON
  http.setRequestHeader("accept", "application/json");

  // definimos la función que se ejecuta cada que el estado de la petición cambia
  http.onreadystatechange = function () {
    // validamos si la petición ya fue completada (estado 4)
    if (http.readyState === 4) {
      // si la petición fue exitosa (código 200)
      if (http.status === 200) {
        // convertimos la respuesta de texto a un objeto JSON
        const json = JSON.parse(http.responseText);
        // obtenemos el arreglo de películas desde la propiedad results del JSON
        const peliculas = json.results;
        // mandamos las películas obtenidas a la función que construye las tarjetas en pantalla
        construirPeliculasPopulares(peliculas);
      } else {
        // si la API devuelve error, mostramos mensaje en consola y alerta al usuario
        console.error("Error en la respuesta de la API TMDB");
        alert("Error al obtener más películas");
      }
    }
  };

  // enviamos la petición AJAX para que se ejecute
  http.send();
}



// Función que obtiene los detalles de una película específica usando AJAX
function getDetallePeliculas(idmovie) {
  // creamos el objeto XMLHttpRequest para realizar la petición AJAX
  const http = new XMLHttpRequest();
  // construimos la url usando el id de la película recibida como parámetro
  const url = `${baseUrlApi}/movie/${idmovie}?language=es-MX`;

  // configuramos la petición con método GET, la url y true para hacerlo asíncrono
  http.open("GET", url, true);
  // agregamos los headers de autorización y de aceptación de JSON
  http.setRequestHeader("Authorization", options.headers.Authorization);
  http.setRequestHeader("accept", "application/json");

  // definimos la función que escucha los cambios en el estado de la petición
  http.onreadystatechange = function () {
    // si el estado es 4, significa que la petición ya se completó
    if (http.readyState === 4) {
      // si la respuesta fue exitosa (código 200)
      if (http.status === 200) {
        // convertimos el texto recibido a JSON
        const json = JSON.parse(http.responseText);
        // enviamos toda la información al constructor de detalle de película
        construirDetalle(json);
      } else {
        // si ocurre un error mostramos mensaje en consola y un alerta general
        console.error("Error en la respuesta de la API TMDB");
        alert("Error al obtener los detalles de la película");
      }
    }
  };

  // enviamos la petición AJAX ya configurada
  http.send();
}



  // función general para construir las tarjetas de inicio de cada una de las películas populares
function construirPeliculasPopulares(peliculas) {
  // se recorre el arreglo de películas devuelto por la API usando un for of para poder mostrar cada película dentro de una tarjeta en la página
  for (let movie of peliculas) {
    
    // se crea un elemento div que funcionará como contenedor general de cada tarjeta
    let contenidoTarjetas = document.createElement("div");
    contenidoTarjetas.className = "contenidoTarjetas";
    // se agrega la tarjeta al contenedor principal en el HTML
    contenedorTarjetas.appendChild(contenidoTarjetas);

    // se crea un elemento h2 donde estará el título de la película
    let tituloConttarjeta = document.createElement("h2");
    tituloConttarjeta.className = "tituloConttarjeta";
    // el título mostrado será el nombre de la película obtenido del JSON
    tituloConttarjeta.textContent = movie.title;

    // se crea un elemento img donde estará la imagen (poster) de la película
    let imagenConttarjeta = document.createElement("img");
    imagenConttarjeta.className = "imagenConttarjeta";
    // si la película tiene poster, se asigna usando la base de imágenes más el path de lo contrario, se usa una imagen por defecto llamada noDisponible.jpg
    imagenConttarjeta.src = movie.poster_path
      ? baseUrlImagenes + movie.poster_path
      : "./noDisponible.jpg";

    // se agregan el título y la imagen dentro del contenedor de la tarjeta
    contenidoTarjetas.appendChild(tituloConttarjeta);
    contenidoTarjetas.appendChild(imagenConttarjeta);

    // se crea un h3 que funciona como subtítulo para mostrar el año de lanzamiento
    let tituloEstreno = document.createElement("h3");
    tituloEstreno.className = "tituloEstreno";
    tituloEstreno.textContent = "Año de Lanzamiento";
    contenidoTarjetas.appendChild(tituloEstreno);

    // se crea un elemento p donde se mostrará el año de estreno de la película
    let fechaEstreno = document.createElement("p");
    fechaEstreno.className = "fechaEstreno";
    // usando split("-") se toma únicamente el año del formato YYYY-MM-DD
    fechaEstreno.textContent = movie.release_date.split("-")[0];
    contenidoTarjetas.appendChild(fechaEstreno);

    // se registra un evento click en cada tarjeta para mostrar más información
    // de la película usando AJAX básico
    contenidoTarjetas.addEventListener("click", function () {
      // se llama a la función getDetallePeliculas enviando el id de la película y como segundo parámetro se envía una función callback que recibirá
      // el JSON completo con todos los detalles
      getDetallePeliculas(movie.id, function (jsonMovieDetalle) {
        // una vez que se obtienen los detalles completos de la película, se llama a construirDetalle para mostrar toda la información
        construirDetalle(jsonMovieDetalle);
      });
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
