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
            background-color: #121212;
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
            background-color: #1E1E1E;
            width: 75%;
            height: 85%;
            padding: 1em;
            border-radius: 40px;
            text-align: center;
            align-items: center; 
            justify-content: center;
        }

        .contenidoTarjetas:hover{
            background-color: #2C2C2C;
            transform: scale(1.1);
            transition: 0.5s;
        }

        
        .tituloConttarjeta{            
            margin-top: 2em;
            margin-bottom: 1.5em;
            display: inline-block;
            padding: 10px 1em;
            background-color: #E50914;
            border-radius: 40px;
            color: #FFF;
            font-size: 1em;
        }

        .imagenConttarjeta{
            display: block;
            margin: auto;
            width: 80%;
            height: 65%;
            border-radius: 10px;
        }

        .tituloEstreno{
            padding-top: 20px;
            padding-bottom: 10px;
            color: #FFF;
            margin: 0 2em;
            font-size: 1em;
            border-bottom: 1px solid #FFF;
        }
        
        .fechaEstreno{
            color: #FFF;
            font-size: 1em;
            margin: 1em;
            padding-bottom: 20px;
        }

        /* /estilos para las tarjetas */

        /* estilos para el desplegable de los detalles */

        .overlay{
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(30, 30, 30, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            width: 100%;
            overflow: hidden;
        }

        .contenidoDetalle{
            background: #333;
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
            padding: 10px;
            border-radius: 40px;
            width: 100%;
            font-size: 1.5em;
            float: center
        }
            
        .imagenDetalle {
            width: 70%;
            border-radius: 20px;
            margin: 20px 0;
            items-align: center;
        }

        .h2Titulos{
            text-align: center;
            color: #FFF;
            font-size: 1.5em;
            margin: 1em 3em;
            padding-bottom: 20px;
            border-bottom: 1px solid #FFF;
        }

        .overviewPeli{
            color: #FFF;
            font-size: 1.2 em;
            line-height: 1.5em;
            margin: 1em 5em;
            line-height: 2em;
        }

        .btnCerrarDetalle {
            position: sticky;
            top: 10px;
            left: 10px;
            background-color: crimson;
            color: white;
            padding: 4px 16px;
            border-radius: 10px;
            cursor: pointer;
            font-size: 2em;
            float: left;
            
        }

        .btnCerrarDetalle:hover {
            background-color: darkred;
        }

        .btnMasPeliculas{
            font-size: 5em;
            background: transparent;
            border: none;
            cursor: pointer;
            color: #FFF;
        }

        .btnMasPeliculas:hover{
            color: #C5C5C5;
        }

        .contenedorColumnas{
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
            margin-top: 5em;
        }

        /* Para el ul para agrupar los elementos */
        .contenedorElementos{
            items-align: center;
            justify-content: center;
            text-align: center;
            margin: 1em;
            display: inline-block;
        }


        .contenedorElementos ul{
            display: flex; 
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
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
            display: inline-block;
            padding: 1em;
        }

        .contenedorElementos li:hover{
            background: darkred;
        }


        .ulInfo{
            list-style: none;
            items-align: center;
            padding-top: 1.2em;
        }

        .liInfo{
            color: #FFF;
            font-size: 1.5em;
            padding: 0 0.5em;
            display: inline-block;
        }

        .contenedorElemScore{
            margin-top: 8em;
        }

        .contenedorElemCompanies{
            margin-top: 8em;
        }

        .contenedorCompanieTarj{
            display: flex; 
            flex-wrap: wrap;
            gap: 40px; 
            justify-content: center;
        }

        .logoCompany{
            margin-top: 10px;
            width: 200px;
            height: 100px;
            margin-bottom: 10px;
        }

        .logoCompany img[src="./noDisponible.jpg"] {
        opacity: 0.6;
        height: 100px;
        }

        /* /Para el ul para agrupar los elementos */
        /* /estilos para el desplegable de los detalles */

    `;

    // Añadimos el elemento style al documento en el head del HTML
    document.head.appendChild(style);
