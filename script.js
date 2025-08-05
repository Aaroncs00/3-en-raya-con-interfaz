const celdas = document.querySelectorAll('[data-cell]');
const mensaje = document.getElementById('mensaje');
const mensajeTexto = document.getElementById('mensaje-texto');
const botonReiniciar = document.getElementById('boton-reiniciar');
const botonEmpezar = document.getElementById('boton-empezar');
const nombreInputX = document.getElementById('nombreX');
const nombreInputO = document.getElementById('nombreO');
const game = document.getElementById('game');
const marcador = document.getElementById('marcador');
const turnoActual = document.getElementById('turno-actual');
const puntajeXSpan = document.getElementById('puntajeX');
const puntajeOSpan = document.getElementById('puntajeO');

const COMBINACIONES_GANADORAS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

let turnoDeX = true;
let nombreX = "Jugador X";
let nombreO = "Jugador O";
let puntajeX = 0;
let puntajeO = 0;

botonEmpezar.addEventListener('click', () => {
  nombreX = nombreInputX.value.trim() || "Jugador X";
  nombreO = nombreInputO.value.trim() || "Jugador O";
  document.getElementById('nombres').classList.add('oculto');
  game.classList.remove('oculto');
  marcador.classList.remove('oculto');
  mensaje.classList.remove('oculto');
  actualizarTurno();
  iniciarJuego();
});

botonReiniciar.addEventListener('click', iniciarJuego);

function iniciarJuego() {
  turnoDeX = true;
  celdas.forEach(celda => {
    celda.classList.remove('X', 'O');
    celda.textContent = "";
    celda.removeEventListener('click', handleClick);
    celda.addEventListener('click', handleClick, { once: true });
  });
  mensaje.classList.add('mensaje-oculto');
  actualizarTurno();
}

function handleClick(e) {
  const celda = e.target;
  const claseActual = turnoDeX ? 'X' : 'O';
  colocarMarca(celda, claseActual);

  if (checkVictoria(claseActual)) {
    terminarPartida(false);
  } else if (esEmpate()) {
    terminarPartida(true);
  } else {
    cambiarTurno();
    actualizarTurno();
  }
}

function colocarMarca(celda, clase) {
  celda.classList.add(clase);
  celda.textContent = clase;
}

function cambiarTurno() {
  turnoDeX = !turnoDeX;
}

function actualizarTurno() {
  turnoActual.textContent = turnoDeX ? nombreX : nombreO;
}

function checkVictoria(clase) {
  return COMBINACIONES_GANADORAS.some(combinacion => {
    return combinacion.every(index => {
      return celdas[index].classList.contains(clase);
    });
  });
}

function esEmpate() {
  return [...celdas].every(celda => {
    return celda.classList.contains('X') || celda.classList.contains('O');
  });
}

function terminarPartida(empate) {
  if (empate) {
    mensajeTexto.textContent = '¡Empate!';
  } else {
    const ganador = turnoDeX ? nombreX : nombreO;
    mensajeTexto.textContent = `¡${ganador} gana!`;
    if (turnoDeX) {
      puntajeX++;
    } else {
      puntajeO++;
    }
    actualizarPuntajes();
  }
  mensaje.classList.remove('mensaje-oculto');
}

function actualizarPuntajes() {
  puntajeXSpan.textContent = `${nombreX} (X): ${puntajeX}`;
  puntajeOSpan.textContent = `${nombreO} (O): ${puntajeO}`;
}
