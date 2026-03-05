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

function addElementEntrantes(e){

    if (e[1].tipo == "caro"){

    let titol = document.createElement("h1");
    titol.innerHTML = e[1].nombre

    let descripcio = document.createElement("p");
    descripcio.innerHTML = e[1].desc

    let imatge = document.createElement("img");
    imatge.innerHTML = e[1].foto

    lista.append(titol)
    lista.append(imatge)
    lista.append(descripcio)
    
}}

function addElementPrimeros(e){

    if (e[1].tipo == "caro"){

    let titol = document.createElement("h1");
    titol.innerHTML = e[1].nombre

    let descripcio = document.createElement("p");
    descripcio.innerHTML = e[1].desc

    let imatge = document.createElement("img");
    imatge.innerHTML = e[1].foto

    lista.append(titol)
    lista.append(imatge)
    lista.append(descripcio)
    
}}

function addElementSegundos(e){

    if (e[1].tipo == "caro"){

    let titol = document.createElement("h1");
    titol.innerHTML = e[1].nombre

    let descripcio = document.createElement("p");
    descripcio.innerHTML = e[1].desc

    let imatge = document.createElement("img");
    imatge.innerHTML = e[1].foto

    lista.append(titol)
    lista.append(imatge)
    lista.append(descripcio)
    
}}

function addElementPostres(e){

    if (e[1].tipo == "caro"){

    let titol = document.createElement("h1");
    titol.innerHTML = e[1].nombre

    let descripcio = document.createElement("p");
    descripcio.innerHTML = e[1].desc

    let imatge = document.createElement("img");
    imatge.innerHTML = e[1].foto

    lista.append(titol)
    lista.append(imatge)
    lista.append(descripcio)
    
}}

onValue(entrantes, function (snapshot) {

    if (snapshot.exists()) {

        let resultats = Object.entries(snapshot.val())
        console.log(resultats)
        clearList()
        for(let i=0; i<resultats.length; i++){

            addElementEntrantes(resultats[i])
        }

    } else {

        lista.innerHTML = "Añade algún entrante"
    }
})

onValue(primeros, function (snapshot) {

    if (snapshot.exists()) {

        let resultats = Object.entries(snapshot.val())
        console.log(resultats)
        clearList()
        for(let i=0; i<resultats.length; i++){

            addElementPrimeros(resultats[i])
        }

    } else {

        lista.innerHTML = "Añade algún plato"
    }
})

onValue(segundos, function (snapshot) {

    if (snapshot.exists()) {

        let resultats = Object.entries(snapshot.val())
        console.log(resultats)
        clearList()
        for(let i=0; i<resultats.length; i++){

            addElementSegundos(resultats[i])
        }

    } else {

        lista.innerHTML = "Añade algún segundo plato"
    }
})

onValue(postres, function (snapshot) {

    if (snapshot.exists()) {

        let resultats = Object.entries(snapshot.val())
        console.log(resultats)
        clearList()
        for(let i=0; i<resultats.length; i++){

            addElementPostres(resultats[i])
        }

    } else {

        lista.innerHTML = "Añade algún postre"
    }
})