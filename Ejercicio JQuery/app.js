/* Ejercicio JQuery 
Nombre: Jonathan Eduardo Moo Mijares y Daniel Donaldo Villanueva Canul
Fecha: 08/12/2025
*/

// Funcion para ejecutar cuando se carga la pagina
$(function(){
    //Sintaxis básica
    // al darle click al boton ejecuta la función que mostrará o quitará el texto
    $("#boton1").click(function() {
        $("#texto1").fadeToggle(300);
    });

    // Selectores
    // al darle click al boton ejecuta la función que cambiará el color de fondo, y quitará ciertos elementos li
    $("#boton2").click(function() {
        $(".cambio").css("background-color", "#afafafff");
        $("ul li:nth-child(2)").css("background-color", "pink");
        $("#lihide").fadeOut(300);
        $("#lihide2").fadeOut(300);
    });

    // al darle click al boton ejecuta la función que regresará el color original de fondo, y volverá a agregar ciertos elementos li
    $("#boton3").click(function() {
        $(".cambio").css("background-color", "#F8F9FA");
        $("ul li:nth-child(2)").css("background-color", "#F8F9FA");
        $("#lihide").fadeIn(300);
        $("#lihide2").fadeIn(300);
    });

    $(".evento").mouseenter(function() {
        alert("Parrafo 2");
    });

    $(".aparecer").mouseenter(function() {
        $("#segundo").slideUp();
    });

    $(".aparecer").mouseleave(function() {
        $("#segundo").slideDown();
    });

});


let randomData = [];
// Grafica con Chart.js  
  for(let contador=0; contador <= 10; contador++){
      let numeroRandom = Math.floor(Math.random() * 100) + 1;
      randomData.push(numeroRandom);
    }

let randomData2 = randomData.map(function() {
  return Math.floor(Math.random() * 100) + 1;
});

let randomData3 = randomData.map(function() {
  return Math.floor(Math.random() * 100) + 1;
});







const xValues = [10,20,30,40,50,60,70,80,90,100];

new Chart("myChart", {
  type: "line",
  data: {
    labels: xValues,
    datasets: [{
      data: randomData,
      borderColor: "red",
      fill: false
    },{
      data: randomData2,
      borderColor: "green",
      fill: false
    },{
      data: randomData3,
      borderColor: "blue",
      fill: false
    }]
  },
  options: {
    legend: {display: false}
  }
});

const xValues2 = [];
const yValues2 = [];
generateData("x * 2 + 7", 0, 10, 0.5);

new Chart("myChart2", {
  type: "line",
  data: {
    labels: xValues2,
    datasets: [{
      fill: false,
      pointRadius: 1,
      borderColor: "rgba(255,0,0,0.5)",
      data: yValues2
    }]
  },    
  options: {
    legend: {display: false},
    title: {
      display: true,
      text: "",
      fontSize: 16
    }
  }
});
function generateData(value, i1, i2, step = 1) {
  for (let x = i1; x <= i2; x += step) {
    yValues2.push(eval(value));
    xValues2.push(x);
  }
}