const resultat = document.getElementById("resultat");
const gameScreen = document.getElementById("gameScreen");
const teamSelect = document.getElementById("teamSelect");

let selectedTeam = [];
let enemyTeam = [];
let currentPlayer = 0;
let currentEnemy = 0;

window.addEventListener("load", cargarTodos);

document.getElementById("button").onclick = () => {
    const valor = document.getElementById("nom1").value.toLowerCase();
    if (valor) buscarPokemon(valor);
};

document.getElementById("tots").onclick = cargarTodos;
document.getElementById("playBtn").onclick = iniciarJuego;

document.querySelectorAll(".tipos button[data-type]").forEach(btn => {
    btn.onclick = () => filtrarPorTipo(btn.dataset.type);
});

// ---------- FUNCIONES ----------
function capitalizar(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Buscar Pokémon por nombre
async function buscarPokemon(nombre) {
    resultat.innerHTML = "";
    resultat.className = "grid detalle";
    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
        const pokemon = await res.json();
        detallePokemon(pokemon);
    } catch {
        resultat.innerHTML = "<p>Pokémon no encontrado</p>";
    }
}

// Cargar todos
async function cargarTodos() {
    resultat.innerHTML = "";
    resultat.className = "grid";
    const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=40");
    const data = await res.json();
    for (const poke of data.results) {
        const resPoke = await fetch(poke.url);
        const pokemon = await resPoke.json();
        pintarPokemon(pokemon);
    }
}

// Filtrar por tipo
async function filtrarPorTipo(tipo) {
    resultat.innerHTML = "";
    resultat.className = "grid";
    const res = await fetch(`https://pokeapi.co/api/v2/type/${tipo}`);
    const data = await res.json();
    for (const p of data.pokemon.slice(0, 30)) {
        const resPoke = await fetch(p.pokemon.url);
        const pokemon = await resPoke.json();
        pintarPokemon(pokemon);
    }
}

// ---------- GRID ----------
function pintarPokemon(pokemon) {
    const div = document.createElement("div");
    div.className = "pokemon";
    div.innerHTML = `
        <h3>${capitalizar(pokemon.name)}</h3>
        <img src="${pokemon.sprites.front_default}">
        <p>${pokemon.types.map(t => `<span class="type ${t.type.name}">${capitalizar(t.type.name)}</span>`).join(" ")}</p>
    `;
    div.onclick = () => detallePokemon(pokemon);
    resultat.appendChild(div);
}

// ---------- DETALLE ----------
function detallePokemon(pokemon) {
    resultat.className = "grid detalle";
    resultat.innerHTML = `
        <div class="detalle-card">
            <div class="imagenes">
                <img src="${pokemon.sprites.front_default}" id="mainImage" class="main-img">
                <div class="switch">
                    <img src="${pokemon.sprites.front_default}" data-img="${pokemon.sprites.front_default}">
                    <img src="${pokemon.sprites.back_default}" data-img="${pokemon.sprites.back_default}">
                    <img src="${pokemon.sprites.front_shiny}" data-img="${pokemon.sprites.front_shiny}">
                    <img src="${pokemon.sprites.back_shiny}" data-img="${pokemon.sprites.back_shiny}">
                </div>
            </div>
            <div class="datos">
                <h2>${capitalizar(pokemon.name)} #${pokemon.id}</h2>
                <p><strong>Tipos:</strong> ${pokemon.types.map(t => `<span class="type ${t.type.name}">${capitalizar(t.type.name)}</span>`).join(" ")}</p>
                <p><strong>Altura:</strong> ${pokemon.height / 10} m</p>
                <p><strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
                <p><strong>Habilidades:</strong> ${pokemon.abilities.map(a => capitalizar(a.ability.name)).join(", ")}</p>
                <h3>Estadísticas</h3>
                <ul>
                    ${pokemon.stats.map(s => `<li>${capitalizar(s.stat.name)}: ${s.base_stat}</li>`).join("")}
                </ul>
            </div>
        </div>
    `;

    const mainImg = document.getElementById("mainImage");
    document.querySelectorAll(".switch img").forEach(img => {
        img.onclick = () => mainImg.src = img.dataset.img;
    });
}

// ---------- JUEGO ----------
async function iniciarJuego() {
    gameScreen.classList.remove("hidden");
    resultat.innerHTML = "";
    teamSelect.innerHTML = "";
    selectedTeam = [];

    const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
    const data = await res.json();

    for (const p of data.results) {
        const r = await fetch(p.url);
        const poke = await r.json();
        const c = document.createElement("div");
        c.className = "pokemon";
        c.innerHTML = `<img src="${poke.sprites.front_default}"><p>${capitalizar(poke.name)}</p>`;
        c.onclick = () => {
            if (selectedTeam.length < 3 && !selectedTeam.find(x=>x.name===poke.name)) {
                selectedTeam.push({
                    name: poke.name,
                    hp: poke.stats[0].base_stat,
                    maxHp: poke.stats[0].base_stat,
                    sprite: poke.sprites.front_default
                });
                c.style.opacity = "0.4";
            }
        };
        teamSelect.appendChild(c);
    }
}

document.getElementById("startBattle").onclick = () => {
    if (selectedTeam.length < 3) return alert("Elige 3 Pokémon");
    enemyTeam = JSON.parse(JSON.stringify(selectedTeam)); // la máquina copia al jugador
    iniciarBatalla();
};

function iniciarBatalla() {
    gameScreen.innerHTML = `
        <h2>Batalla Pokémon</h2>
        <div class="battle">
            <div>
                <h3>Enemigo</h3>
                <img id="enemyImg">
                <div class="hp"><div id="enemyHP"></div></div>
            </div>
            <div>
                <h3>Jugador</h3>
                <img id="playerImg">
                <div class="hp"><div id="playerHP"></div></div>
            </div>
        </div>
        <button id="attackBtn" class="main-btn">Atacar</button>
    `;

    document.getElementById("attackBtn").onclick = atacar;
    currentPlayer = 0;
    currentEnemy = 0;
    actualizarPantalla();
}

function atacar() {
    if (currentPlayer >= selectedTeam.length || currentEnemy >= enemyTeam.length) return;

    const playerImgEl = document.getElementById("playerImg");
    const enemyImgEl = document.getElementById("enemyImg");

    // Animación jugador
    playerImgEl.classList.add("shake");
    setTimeout(()=>playerImgEl.classList.remove("shake"), 300);

    // Daño enemigo
    enemyTeam[currentEnemy].hp -= 15;
    if(enemyTeam[currentEnemy].hp <= 0){
        currentEnemy++;
        if(currentEnemy >= 3) return alert("¡Has ganado la batalla!");
    }

    actualizarPantalla();

    // Turno de la máquina con retraso
    setTimeout(()=>{
        if(currentEnemy < 3 && currentPlayer < 3){
            enemyImgEl.classList.add("shake");
            setTimeout(()=>enemyImgEl.classList.remove("shake"),300);
            selectedTeam[currentPlayer].hp -= 12;
            if(selectedTeam[currentPlayer].hp <= 0){
                currentPlayer++;
                if(currentPlayer >= 3) return alert("Has perdido la batalla");
            }
            actualizarPantalla();
        }
    }, 800);
}

function actualizarPantalla() {
    if(currentEnemy<3){
        document.getElementById("enemyImg").src = enemyTeam[currentEnemy].sprite;
        document.getElementById("enemyHP").style.width = Math.max(enemyTeam[currentEnemy].hp,0) + "%";
    }
    if(currentPlayer<3){
        document.getElementById("playerImg").src = selectedTeam[currentPlayer].sprite;
        document.getElementById("playerHP").style.width = Math.max(selectedTeam[currentPlayer].hp,0) + "%";
    }
}
