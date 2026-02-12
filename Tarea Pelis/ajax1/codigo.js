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

 // Función creada para mostrar los datos de las películas populares y más nuevas
function showData() {
  try {
    // Cargar la primera página
    getNewestMovies();

    // Crear botón para cargar más películas
    let btnMasPeliculas = document.createElement("button");
    btnMasPeliculas.className = "btnMasPeliculas";
    btnMasPeliculas.innerHTML = "&#129091;";
    document.body.appendChild(btnMasPeliculas);

    btnMasPeliculas.addEventListener("click", function () {
      contador++;
      getNewestMoviesExtra();
    });

  } catch (err) {
    console.error(err);
    alert("Ocurrió un error al cargar los datos. Verifica tus llaves o hash.");
  }
}


// Obtener películas populares página 1 (AJAX básico)
function getNewestMovies() {
  const url = `${baseUrlApi}/movie/popular?language=es-MX&page=1`;
  const http = new XMLHttpRequest();

  http.open("GET", url, true);
  http.setRequestHeader("Authorization", options.headers.Authorization);
  http.setRequestHeader("accept", "application/json");

  http.onreadystatechange = function () {
    if (http.readyState === 4) {
      if (http.status === 200) {
        const json = JSON.parse(http.responseText); 
        const peliculas = json.results;
        construirPeliculasPopulares(peliculas);
      } else {
        console.error("Error en la respuesta de la API TMDB");
        alert("Error al obtener los datos de la API");
      }
    }
  };

  http.send();
}


// Obtener películas populares de otras páginas (AJAX clásico)
function getNewestMoviesExtra() {
  const url = `${baseUrlApi}/movie/popular?language=es-MX&page=${contador}`;
  const http = new XMLHttpRequest();

  http.open("GET", url, true);
  http.setRequestHeader("Authorization", options.headers.Authorization);
  http.setRequestHeader("accept", "application/json");

  http.onreadystatechange = function () {
    if (http.readyState === 4) {
      if (http.status === 200) {
        const json = JSON.parse(http.responseText);
        const peliculas = json.results;
        construirPeliculasPopulares(peliculas);
      } else {
        console.error("Error en la respuesta de la API TMDB");
        alert("Error al obtener más películas");
      }
    }
  };

  http.send();
}