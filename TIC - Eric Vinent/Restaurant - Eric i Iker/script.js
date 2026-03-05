import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js"
import { getDatabase, ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js"


const appSettings = {

    databaseURL: "https://restaurante-b8583-default-rtdb.europe-west1.firebasedatabase.app/"
}

const app = initializeApp(appSettings)
const database = getDatabase(app)

const entrantes = ref(database, "entrantes")
const primeros = ref(database, "primeros")
const segundos = ref(database, "segundos")
const postres = ref(database, "postres")

const nombre = document.getElementById("nombre")
const desc = document.getElementById("desc")
const foto = document.getElementById("foto")
const tipo = document.getElementById("tipo")

const crearEntrante = document.getElementById("crear-entrante")
const crearPrimero = document.getElementById("crear-primero")
const crearSegundo = document.getElementById("crear-segundo")
const crearPostre = document.getElementById("crear-postre")

const lista = document.getElementById("lista")

crearEntrante.addEventListener("click", function () {

    let entrante = {

        nombre: nombre.value,
        desc: desc.value,
        foto: foto.value,
        tipo: tipo.value,
    }

    push(entrantes, entrante)
    clearInput()
  
})

crearPrimero.addEventListener("click", function () {

    let primero = {

        nombre: nombre.value,
        desc: desc.value,
        foto: foto.value,
        tipo: tipo.value,
    }

    push(primeros, primero)
    clearInput()
  
})

crearSegundo.addEventListener("click", function () {

    let segundo = {

        nombre: nombre.value,
        desc: desc.value,
        foto: foto.value,
        tipo: tipo.value,
    }

    push(segundos, segundo)
    clearInput()
  
})

crearPostre.addEventListener("click", function () {

    let postre = {

        nombre: nombre.value,
        desc: desc.value,
        foto: foto.value,
        tipo: tipo.value,
    }

    push(postres, postre)
    clearInput()
  
})

function clearInput() {

    nombre.value = ""
    desc.value = ""
    foto.value = ""
    tipo.value = ""
}

