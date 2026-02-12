//Nombre: Jonathan Eduardo Moo Mijares
//Fecha: 24/10/2025
//Descripción: Estilo para la aplicación

    // Creamos el elemento style con una template literal que contiene el código CSS
    let style = document.createElement("style");
    style.textContent = `

    /* estilos generales */
        *{
            margin: 0;
            padding: 0;
        }

        body{
            background-color: #111;
            font-family: Arial, Helvetica, sans-serif;
            text-align: center;
        }

        .titulo{
            text-align: center;
            font-size: 2em;
            margin-top: 2em;
            margin-bottom: 1em;
            color: #FFF;
            background-color: #202020;
            display: inline-block;
            padding: 10px 1em;
            border-radius: 40px;
        }
        
    /* /estilos generales */
    
    /* estilos para el input */
        .inputContenedor{
            gap: 10px;
            margin: 1em;
            
        }

        .input {
            padding: 1em 0.5em;
            background-color: #3a3939;
            color: #ffffff;
            border: none;
            border-radius: 0.5em;
            outline: none;
            width: 25%;
        }
            

        .boton {
            margin-left: 0.5em;
            padding: 0.8em;
            outline: none;
            border: none;
            background-color: #e01a38;
            color: #ffffff;
            border-radius: 0.5em;
            cursor: pointer;
        }
        
        .boton:hover {
            background-color: #ff7878c4;
        }

        
        .listaSugerencias {
            position: absolute;
            width: 25%;
            background-color: #555;
            color: #ffffff;
            z-index: 1;
            margin-left: 34%;

        }

        .liSugerencia {
            padding: 10px;
            cursor: pointer;
            border-bottom: 1px solid #ddd;
            list-style: none;
        }

        .liSugerencia:hover {
            background: #f0f0f0;
        }

        /* /estilos para el input*/
        
        
        /* estilos para las tarjetas */

        .contenedorTarjetas{
            display: grid; 
            grid-template-columns: repeat(4, 1fr); 
            gap: 10px;
            width: 100%;
            margin: 0 auto;
        }

        
        .contenidoTarjetas{
            position: relative;
            cursor: pointer;
            margin: 2em;
            background-color: #222;
            width: 250px;
            height: 350px;
            padding: 1em;
            border-radius: 40px;
            text-align: center;
            align-items: center; 
            justify-content: center;
        }

        .contenidoTarjetas:hover{
            background-color: #ff7878c4;
        }

        
        .tituloConttarjeta{            
            margin-top: 2em;
            margin-bottom: 1.5em;
            display: inline-block;
            padding: 10px 1em;
            background-color: #EC1D24;
            border-radius: 40px;
            color: #FFF;
            font-size: 1em;
        }

        .imagenConttarjeta{
            display: block;
            margin: auto;
            width: 75%;
            height: 50%;
            border-radius: 100%;
        }
        
        /* /estilos para las tarjetas */

        /* estilos para el desplegable de los detalles */

        .overlay{
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(0,0,0,0.7);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            width: 100%;
            overflow: hidden;
        }

        .contenidoDetalle{
            background: #222;
            color: #000;
            border-radius: 15px;
            padding: 20x;
            text-align: center;
            width: 75%;
            height: 75%;
            box-shadow: 0 0 10px rgba(0,0,0,0.5);
            max-height: 80vh;
            overflow-y: auto;
            overflow-x: hidden; 
        }

        .tituloDetalle{
            text-align: center;
            margin-top: 2em;
            margin-bottom: 1em;
            color: #FFF;
            background-color: #202020;
            padding: 10px 1em;
            border-radius: 40px;
            width: 100%;
            font-size: 1.5em;
            float: center
        }
            
        .imagenDetalle {
            width: 30%;
            border-radius: 50px;
            margin: 20px 0;
            items-align: left;
        }

        .btnCerrarDetalle {
            background-color: crimson;
            color: white;
            padding: 8px 16px;
            border-radius: 10px;
            cursor: pointer;
            font-size: 2em;
            float: left;
            
        }

        .btnCerrarDetalle:hover {
            background-color: darkred;
        }

        /* Para el ul para agrupar los elementos */
        .contenedorElementos{
            items-align: center;
            justify-content: center;
            text-align: center;
            margin: 1em;
            display: inline-block;
        }

        .h2Titulos{
            text-align: left;
            color: #FFF;
            font-size: 1.5em;
            margin: 1em;
            padding-bottom: 20px;
            border-bottom: 1px solid #FFF;
        }

        .contenedorElementos ul{
            display: grid; 
            grid-template-columns: repeat(5, 1fr); 
            gap: 20px; 
            list-style: none;
            items-align: center;
        }

        .contenedorElementos li{
            background: #444;
            border-radius: 8px;
            transition: 0.3s;
            text-align: center;
            color: #FFF;
            margin-bottom: 10px;
            display: inline-block;
            padding: 1em;
        }

        .contenedorElementos li:hover{
            background: darkred;
        }

        /* /Para el ul para agrupar los elementos */
        /* /estilos para el desplegable de los detalles */

    `;

    // Añadimos el elemento style al documento en el head del HTML
    document.head.appendChild(style);
