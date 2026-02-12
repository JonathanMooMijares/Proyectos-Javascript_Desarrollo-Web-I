//  Nombre: Jonathan Eduardo Moo Mijares
// Fecha 07/10/2025

//al hacer uso de lo obtenido en la clase Unidad, importamos toda la clase para poder utilizarla.
import { Unidad } from "./unidad.js";

//creamos la clase Alumnos para realizar la la generacion de noCOntrol, promedio y desplegar lo que vamos a mostrar en la tabla
//se usa export porque también se necesitará lo que haya dentro para main.js
export class Alumnos {

    //creamos el constructor donde asignaremos a cada alumno un noControl aleatorio, obtendremos todas las calificaciones por unidad dadas en Unidad
    //y a base de esas caliicaciones obtener el promedio, para posteriormente desplegar toda la información en la tabla
    constructor() {
        this.noControl = this.generarNoControl();

        //instanciamos la clase Unidad para poder obtener las calificaciones por unidad
        const unidad = new Unidad();
            this.califcacionU1 = unidad.generarCalifcacion();
            this.califcacionU2 = unidad.generarCalifcacion();
            this.califcacionU3 = unidad.generarCalifcacion();
            this.califcacionU4 = unidad.generarCalifcacion();

        this.promedio = this.calcularPromedio();
    }

    //creamos un método que nos permita realizar un número aleatorio entre 10000 y 99999
    generarNoControl(){
        //en este caso definimos como mínimo 10000 y como máximo 99999 para cumplir los 5 dígitos para un número de control
        const min = 10000;
        const max = 99999;

        //y devolvemos el número aleatorio para que sea asignado en this.noControl
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    //hacemos el segundo método donde ocuaremos lo dado en la clase Unidad y sus calificaciones por unidad para obtener el promedio
    calcularPromedio(){
        //solamente hacemos una summa entre las cuatro calificaiones y se dividen entre 4 para devolver el promedio y asginarse a this.promedio
        const operacion = (this.califcacionU1 + this.califcacionU2 + this.califcacionU3 + this.califcacionU4) / 4;
        return operacion;
    }


    //creamos el tercer metodo domde realizaremos la desplegación de la información en una tabla
    desplegarDatos(){
        //en este caso el método solo devolverá una cadena donde se mostrará el noControl, calificaones por unidad y el promedio
        return `
            <tr align="center">
                <td>${this.noControl}</td>
                <td>${this.califcacionU1}</td>
                <td>${this.califcacionU2}</td>
                <td>${this.califcacionU3}</td>
                <td>${this.califcacionU4}</td>
                <td>${this.promedio}</td>
            </tr>
        `;
    }


}