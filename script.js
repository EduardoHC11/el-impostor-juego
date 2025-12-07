// Lista de futbolistas (puedes editar/añadir)
const futbolistas = [
  "Lionel Messi",
  "Cristiano Ronaldo",
  "Neymar",
  "Kylian Mbappé",
  "Kevin De Bruyne",
  "Erling Haaland",
  "Vinicius Jr",
  "Ronaldinho",
  "Luka Modrić",
  "Luis Suárez",
  "Mohamed Salah"
];

let players = [];
let shuffledPlayers = [];
let roles = [];
let currentIndex = 0;

// --- DOM ---
const addBtn = document.getElementById("addPlayerBtn");
const nameInput = document.getElementById("playerName");
const playerList = document.getElementById("playerList");
const startBtn = document.getElementById("startGameBtn");

const assignmentBox = document.getElementById("assignmentBox");
const currentPlayerEl = document.getElementById("currentPlayer");
const revealBtn = document.getElementById("revealBtn");
const resultEl = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");

// --- AGREGAR JUGADORES ---
addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (!name) return;
  players.push(name);
  nameInput.value = "";
  renderPlayerList();
});

function renderPlayerList() {
  playerList.innerHTML = "";
  players.forEach(p => {
    const li = document.createElement("li");
    li.textContent = p;
    playerList.appendChild(li);
  });
}

// --- INICIAR PARTIDA ---
startBtn.addEventListener("click", () => {
  if (players.length < 3) {
    alert("Necesitas mínimo 3 jugadores.");
    return;
  }

  // Mezclar jugadores (para que el turno sea aleatorio)
  shuffledPlayers = [...players].sort(() => Math.random() - 0.5);

  // Elegir futbolista real para los inocentes
  const futbolReal = futbolistas[Math.floor(Math.random() * futbolistas.length)];

  // Preparar roles: por defecto todos reciben el nombre del futbolista
  roles = new Array(shuffledPlayers.length).fill(futbolReal);

  // Asignar impostores según cantidad
  if (shuffledPlayers.length >= 6) {
    // 2 impostores
    let i1 = Math.floor(Math.random() * shuffledPlayers.length);
    let i2;
    do {
      i2 = Math.floor(Math.random() * shuffledPlayers.length);
    } while (i2 === i1);
    roles[i1] = "IMPOSTOR";
    roles[i2] = "IMPOSTOR";
  } else {
    // 1 impostor
    let i = Math.floor(Math.random() * shuffledPlayers.length);
    roles[i] = "IMPOSTOR";
  }

  // Empezar por el primer turno
  currentIndex = 0;

  // Ocultar la primera tarjeta (asume que es la de agregar jugadores)
  document.querySelector(".card").classList.add("hidden");
  assignmentBox.classList.remove("hidden");

  showCurrentPlayer();
});

// --- MOSTRAR TURNO ACTUAL ---
function showCurrentPlayer() {
  currentPlayerEl.textContent = shuffledPlayers[currentIndex];
  resultEl.textContent = "";
  resultEl.classList.remove("impostor");
  nextBtn.classList.add("hidden");
}

// --- REVELAR ROL ---
revealBtn.addEventListener("click", () => {
  const role = roles[currentIndex];

  if (role === "IMPOSTOR") {
    resultEl.textContent = "❌ ERES EL IMPOSTOR";
    resultEl.classList.add("impostor"); // puedes usar esta clase en CSS para efecto
  } else {
    resultEl.textContent = `✔ Tu jugador es: ${role}`;
    resultEl.classList.remove("impostor");
  }

  // Mostrar botón para continuar
  nextBtn.classList.remove("hidden");
});

// --- SIGUIENTE ---
nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= shuffledPlayers.length) {
    // Fin de asignaciones
    assignmentBox.innerHTML = `
      <h2>Asignaciones completadas</h2>
      <p>¡Listo! Todos ya vieron su rol. Que empiece el juego ⚽</p>
      <button id="reloadBtn">Nueva partida</button>
    `;
    document.getElementById("reloadBtn").addEventListener("click", () => location.reload());
    return;
  }

  showCurrentPlayer();
});
