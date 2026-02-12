//Nobmre: Jonathan Eduardo Moo Mijares
//Fecha 20/09/2025
//Descripción: Juego usnado lo aprendido de canvas, envetos y timers.

//Aqui declaramos lo necesario para el juego, de que las const es donde se va a visualizar en el clickinCanves.html
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreText = document.getElementById("score");
const levelText = document.getElementById("level");
const timerText = document.getElementById("timer");


// y las variables que vamos a usar para darle marcha al juego
let x = 0,
  y = 0,
  size = 50;
let score = 0;
let timeVisible = 2000;
let gameInterval;
let level = 1;
let countdownInterval;
let totalTime = 35;
let remainingTime = totalTime;

// funncion que hace de contador regresivo para que llama a la función endgame para ver si el jugador gano o perdio
function startTotalCountdown() {
  countdownInterval = setInterval(() => {
    remainingTime--;
    timerText.textContent = remainingTime;
    if (remainingTime <= 0) {
      endGame(false); //cuando se acaba el tiempo va a checar si perdio o gano
    }
  }, 1000);
}

// aqui ahace la verificación de si el jugador supera los 5 niveles o no y pierde
function endGame(forceLose = false) {
  clearInterval(gameInterval);
  clearInterval(countdownInterval);

  if (!forceLose && score >= 40 && level === 5) {
    alert("¡Has ganado! Superaste los 5 niveles en el tiempo límite.");
    window.location.href = "../resultado/ganador.html";
  } else {
    alert("Has perdido. No lograste completar los 5 niveles en 35 segundos.");
    window.location.href = "../resultado/perdedor.html";
  }
  //window.location.href = "../index.html";
}

//en esta función se dibja lo que vamos a clickear en este caaso las figuras
function drawShape() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  x = Math.random() * (canvas.width - size * 2) + size;
  y = Math.random() * (canvas.height - size * 2) + size;

  ctx.beginPath();
  switch (level) {
    case 1: // El nivel 1 va a ahcer la forma de circulo
      ctx.arc(x, y, size, 0, Math.PI * 2);
      break;

    case 2: // El nivel 2 va a hacer la forma de cuadrado
      ctx.rect(x - size, y - size, size * 2, size * 2);
      break;

    case 3: // el nivel 3 va a hacer la forma de triangulo
      ctx.moveTo(x, y - size);
      ctx.lineTo(x - size, y + size);
      ctx.lineTo(x + size, y + size);
      ctx.closePath();
      break;

    case 4: // el nivel 4 va a hacer la forma de estrella
      drawStar(ctx, x, y, 5, size, size / 2);
      break;

    case 5: // y aquí hace una combinación de las 4 anteriores como BONUS
      let fig = Math.floor(Math.random() * 4) + 1;
      if (fig === 1) ctx.arc(x, y, size, 0, Math.PI * 2);
      if (fig === 2) ctx.rect(x - size, y - size, size * 2, size * 2);
      if (fig === 3) {
        ctx.moveTo(x, y - size);
        ctx.lineTo(x - size, y + size);
        ctx.lineTo(x + size, y + size);
        ctx.closePath();
      }
      if (fig === 4) drawStar(ctx, x, y, 5, size, size / 2);
      break;
  }
  ctx.fillStyle = "rgb(133, 55, 20)";
  ctx.fill();
}

// para hacer una estrella bien, necesitamos una función aparte para poder completarla
function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
  let rot = (Math.PI / 2) * 3;
  let step = Math.PI / spikes;
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(
      cx + Math.cos(rot) * outerRadius,
      cy + Math.sin(rot) * outerRadius
    );
    rot += step;
    ctx.lineTo(
      cx + Math.cos(rot) * innerRadius,
      cy + Math.sin(rot) * innerRadius
    );
    rot += step;
  }
  ctx.lineTo(cx, cy - outerRadius);
  ctx.closePath();
}

// en esta parte básicamente verificar si da click en la figura
canvas.addEventListener("click", function (e) {
  const rect = canvas.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const clickY = e.clientY - rect.top;
  const sonido = new Audio("../sound/laser.mp3");

  let hit = false;
  switch (level) {
    case 1: // círculo
      hit = Math.sqrt((clickX - x) ** 2 + (clickY - y) ** 2) < size;
      break;
    case 2: // cuadrado
      hit =
        clickX > x - size &&
        clickX < x + size &&
        clickY > y - size &&
        clickY < y + size;
      break;
    case 3: // triángulo
    case 4: // estrella
    case 5: // a
      hit = Math.sqrt((clickX - x) ** 2 + (clickY - y) ** 2) < size;
      break;
  }

  // esta condción checa que si se da un click llegue a sumar en 1 la puntiación y se anote directamente en score, además de que reproduce un pequeño sonido.
  if (hit) {
    score++;
    scoreText.textContent = score;
    sonido.play();

    // Aqui hacemos el seguimiento de niveles donde necesitan llegar a cierto score para poder ascender de nivel
    let newLevel =
      score >= 40 ? 5 : score >= 30 ? 4 : score >= 20 ? 3 : score >= 10 ? 2 : 1;
    // y aquí checa que en caso de ser un nivel normal solo muestre el logro de pasarlo y si es ya el último te mete en un nivel BONNUS
    if (newLevel !== level) {
      level = newLevel;
      if (level === 5) {
        score += 10;
        scoreText.textContent = score;
        levelText.textContent = "BONUS";
        alert(
          "¡Entraste al NIVEL BONUS! Ganaste 10 puntos extra, consigue los que puedas !"
        );
      } else {
        levelText.textContent = level;
        alert("¡Felicitaciones! Ahora estás en el nivel " + level);
      }
    }

    // esta funcion hace que cambie la dificultad o agrege más dificultad por cada nivel al juego, quitando de 30ms por nivel
    if (timeVisible > 400) {
      timeVisible -= 35;
      clearInterval(gameInterval);
      gameInterval = setInterval(drawShape, timeVisible);
    }

    drawShape();
  }
});

gameInterval = setInterval(drawShape, timeVisible);
drawShape();
startTotalCountdown(); // Iniciar contador global
