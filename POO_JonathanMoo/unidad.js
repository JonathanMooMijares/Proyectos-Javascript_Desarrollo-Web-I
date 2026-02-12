//  Nombre: Jonathan Eduardo Moo Mijares
// Fecha 07/10/2025

//creamos la clase Unidad para realizar la generación de cada calificacion x unidad
//usamos export para que la clase pueda ser importada en Alumnos
export class Unidad {

    //creamos el constructor donde asignaremos a cada calificacion por unidad lo que se genere en el método generarCalifcacion
    constructor() {
        //asignamos a cada unidad una calificación aleatoria entre 0 y 100
        this.califcacionU1 = this.generarCalifcacion(); 
        this.califcacionU2 = this.generarCalifcacion();
        this.califcacionU3 = this.generarCalifcacion(); 
        this.califcacionU4 = this.generarCalifcacion();
    }

    //creamos el método generarCalificaciones para asginarle a cada calificaciones por unidad una calificación aleatoria entre 0 y 100
    generarCalifcacion(){
        /*//definimos el rango de los números aleatorios, en este caso 0 como mínimo y 100 como máximo
        const min = 0;
        const max = 100;
        //y devolvemos para que se guarde en casa unidad una calificacion aleatoria
        return Math.floor(Math.random() * (max - min + 1)) + min;*/
        const probabilidad = 0.8;
        const probAlta = Math.random() < probabilidad;

        if (probAlta) {
            return Math.floor(Math.random() * (100 - 70 + 1)) + 70;
        }else{
            return Math.floor(Math.random() * (69 - 0 + 1)) + 0;
        }
    }
}