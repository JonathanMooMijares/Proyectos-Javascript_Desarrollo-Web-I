//Nombre: Jonathan Eduardo Moo Mijares
//Fecha: 22/09/2025
//Descripción: archivo .js para la validación de una contraseña usando focus y blur para que al escribr valide si se cumple los requisitos.

//funcinción para ejecutar al cargar la pagina y acceder al input y los checkbox
window.onload = function () {
  // aatraemos los elementos del html a base de su "name" para poder guardarlos en su variable
  var form = document.forms["fpass"];
  var input = form["pass"];

  //usamos el id para poder colocar un mensaje posteriormente
  var mensaje = document.getElementById("id");

  // atraemos todos lo checkboxes
  var checks = document.forms["check"];

  //guardamos 1 por 1 los checkbox según su numero de orden por el orden del formulario
  var mayor = checks["0"];
  var minuscula = checks["1"];
  var mayuscula = checks["2"];
  var numero = checks["3"];
  var simbolo = checks["4"];

  // funcion principal que se va a encargar de la lógica para validar cada checkbox.
  function validar() {
    //declaramos la variable pass que será lo que se escriba además de una variable mas para verificar si se cumple cada cosa.
    var pass = input.value;
    var verificador = 0;

    //aquí se ve si cumple de que el número de caracteres sea mayor de 7
    if (pass.length > 7) {
      mayor.checked = true;
      verificador++;
    } else {
      mayor.checked = false;
    }

    //aquí se ve si cumple de que tenga una letra minúscula
    if (/[a-z]/.test(pass)) {
      minuscula.checked = true;
      verificador++;
    } else {
      minuscula.checked = false;
    }

    //aquí se ve si cumple de que tenga una letra mayúscula
    if (/[A-Z]/.test(pass)) {
      mayuscula.checked = true;
      verificador++;
    } else {
      mayuscula.checked = false;
    }

    //aquí se ve si cumple de que tenga un número
    if (/[0-9]/.test(pass)) {
      numero.checked = true;
      verificador++;
    } else {
      numero.checked = false;
    }

    //aquí se ve si cumple de que tenga un símbolo especial
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pass)) {
      simbolo.checked = true;
      verificador++;
    } else {
      simbolo.checked = false;
    }

    // y aquí usando ternarios para simplifcar va a mostrar un mensaje siempre que el verificador sea 5, en este caso contraseña valida si es verdad, o sino contraseña no valida
    mensaje.innerHTML =
      verificador === 5
        ? "<b style='color: green;'>" + "Contraseña válida" + "</b>"
        : "<b style='color: red;'>" + "Contraseña no válida" + "</b>";
    return verificador === 5;
  }

  //aquí usaremos oninput para que cuando vea lo que escribamos y a la par al escribir valide todo lo que hay en la función
  input.oninput = function () {
    validar();
  };

  //aquí usamos el onblur para que cuando queramos salir del input, no se deje de escribir y mande un mensaje para que terminemos la contraseña completa, a base de la negación de la función para abarcar desde que no hya nada hasta cuando hay
  input.onblur = function () {
    if (!validar()) {
      mensaje.innerHTML =
        "<b style='color: red;'>" + "Escribe tu contraseña" + "</b>";
      input.focus();
    }
  };
};
