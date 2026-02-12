//  Nombre: Jonathan Eduardo Moo Mijares
// Fecha 07/10/2025

//para obtener lo realizado en Alumnos, importamos la clase
import { Alumnos } from "./alumno.js";

// se crea cantidad para definir cuantos alumnos se mostrarán, para cumplir lo de n alumnos, en este caso sera de 1 a 10 alumnos
const cantidad = Math.floor(Math.random() * 10) + 1;

// creamos una variable para almacenar la construcción de la tabla, mediante una cadena de caracteres
let table = `
    <table border="1">
        <tr >
            <th>Número de Control</th>
            <th>Califacion Unidad 1</th>
            <th>Califacion Unidad 2</th>
            <th>Califacion Unidad 3</th>
            <th>Califacion Unidad 4</th>
            <th>Promedio</th>
        </tr>
`;// termina la cadena de caracteres p1
  
//realizamos un for para que se segun la cantidad aleatoria arrojada o alumnos se llame al objetivo Alumnos, para que use el método desplegarDatos
// generando la información de n alumnos aleatoriamente
for(let i = 1; i <= cantidad; i++){
    //primero tenemos que crear un nuevo objeto de la clase Alumnos y así asignarle el método desplegarDatos y pueda ser utilizado
    const alumno = new Alumnos();
    table += alumno.desplegarDatos(); // aquí inicia la tabla del método
}

// termina la tabla
table += "</table>";

// para poder insertarlo en el html definiendo un div con id table, hacemos un innerHTML para la variable table
document.getElementById("table").innerHTML = table;