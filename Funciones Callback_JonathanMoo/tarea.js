//Nombre: Jonathan Eduardo Moo Mijares 
//Fecha: 01/10/2025

// Descripción: uso del manejo de funciones y callbacks para la realización de la comprobación del inicio de sesión mediante la combinación de callbacks, funciones flecha y ternarios.

//se hace uso del la función ask que vimos en clase para hacer la pregunas, en caso de que sea si se cumple una condicion o no 
function ask(question, yes, no) {
    if (confirm(question)) yes() //usamos el ejemplo que nos proporcionó es.javascript.info
    else no();
}

// llamos a la función ask con los argumentos, en este caso question, yes y no
ask(
    //pregunta inicial == question
    "¿Quieres iniciar sesión?",

    //función flecha para la realización de la comprobación == yes
    () => {
        //le pedimos al usuario el tipo de usuario que es
        let usuario = prompt("¿Qué tipo de usuario eres?");

        //hacemos el uso del switch para que sea más legible, simplificando la parte de validacion de usuario.
        switch (usuario) {

            //en caso de que sea un Admin, va a pedir lo necesario para su ingreso, en este caso la contraseña
            case "Admin":
                // se pide la contraseña al usuario
                let contrasena = prompt("Ingresa la contraseña");
                //una vez puesta la contraseña definimos la variable de mensaje para que nos permita mostrar el resultado de las condiciones
                let mensaje = contrasena == "TheMaster" ? "Bienvenido" // si es TheMaster, se devuelve el mensaje de bienvenida
                    : contrasena == "" || contrasena == null ? "Cancelado" // si es null o vacio, se devuelve el mensaje de cancelado
                        : "Contraseña incorrecta" // y si no es vacio, null o correcta se ingresó una contreña incorrrecta
                alert(mensaje); //y mandamos el mensaje que aplique según la contraseña ingresada mediante un alert
                break; //se cierra el switch

            //caso de que sea vacio, solo envía el mensaje de cancelado
            case "":
                alert("Cancelado")
                break;

            //caso de que sea nullo, solo envía el mensaje de cancelado
            case null:
                alert("Cancelado")
                break;
            // y por defecto, si no es ni Admin ni vacio, nullo, se envía el mensaje de no se conoce
            default:
                alert("No te conozco");
                break;
        }

    },

    //funcion flecha por si se cumple la condicion de cancelacion == no
    () => {
        alert("Cancelado")
    }

)