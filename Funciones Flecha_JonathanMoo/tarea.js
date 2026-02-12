//Nombre: Jonathan Eduardo Moo Mijares 
//Fecha: 01/10/2025

//DEscripccion: uso de función flecha para la realización de la comprobación del iniciio de sesión mediante ternarios

// preguntamos al usuario qué tipo de usuario es
let usuario = prompt("Qué tipo de usuario eres?");

// definimos la funcion flecha combinado con la condicion ternario
const inicioSesionFlecha = (usuario == "Admin") ?
    () => { //en caso de que sea admin, se realiza lo que hay dentro de esta funcion
        //preguntamos la contraseñna
        let contrasena = prompt("Ingresa la contraseña");

        // y para que nos de el mensaje respectivo asignamos a mensaje lo que devuelva la condicion ternaria
        let mensaje = contrasena == "TheMaster" ? "Bienvenido" // si es TheMaster, se devuelve el mensaje de bienvenida
            : contrasena == "" || contrasena == null ? "Cancelado"// si es null o vacio, se devuelve el mensaje de cancelado
                : "Contraseña incorrecta"// de lo contrario si no es vacio, null o correcta se ingresó una contreña incorrrecta
        // y por ultimo devolvemos el mensaje
        return mensaje;
    } :
    () => {
        //en caso de que no sea haya puesto Admin, se asigna a mensaje lo que devuelva la condicion ternaria
        let mensaje = usuario == "" || usuario == null ? "Cancelado" // si el usuario puso vacio o null, se devuelve el mensaje de cancelado 
            : "No te conozco";// si no es vacio, null se se ingresó una contreña incorrrecta

        // y por ultimo devolvemos el mensaje
        return mensaje;
    };
// y llamamos a la funcion flecha con un alert 
alert(inicioSesionFlecha());
