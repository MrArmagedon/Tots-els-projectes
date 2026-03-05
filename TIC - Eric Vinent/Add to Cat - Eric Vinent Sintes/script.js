import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js"
import { getDatabase, ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js"


const appSettings = {

    databaseURL: "https://add-to-cat-default-rtdb.europe-west1.firebasedatabase.app/"
}

const app = initializeApp(appSettings)
const database = getDatabase(app)
const itemsInDB = ref(database, "items")

const inputField = document.getElementById("input-field")
const addButton = document.getElementById("add-button")
const lista = document.getElementById("lista")

addButton.addEventListener("click", function () {

    let inputValue = inputField.value
    /*let el = document.createElement("li")
    el.innerHTML = inputValue
    lista.append(el)
    inputField.value = ""*/

    push(itemsInDB, inputValue)
    clearInput()
})

function clearInput() {

    inputField.value = ""
}

function clearList() {

    lista.innerHTML = ""
}

function addElement(e){

if (e[1].tipus == "entrante"){

    let titol = document.createElement("h1");
    titol.innerHTML = e[1].nom

    let imatge = document.createElement("img");
    imatge.innerHTML = e[1].img

    let descripcio = document.createElement("h3");
    descripcio.innerHTML = e[1].desc

    lista.append(titol)
    lista.append(imatge)
    lista.append(descripcio)

}
    


    /*let elementLi = document.createElement("li")
    elementLi.id = e[0]
    elementLi.textContent = e[1]
    elementLi.addEventListener("click", function(){

        let loc = ref(database, `items/${e[0]}`)
        remove(loc)
    })*/

    lista.append(elementLi)
}

onValue(itemsInDB, function (snapshot) {

    if (snapshot.exists()) {

        let resultats = Object.entries(snapshot.val())
        console.log(resultats)
        clearList()
        for(let i=0; i<resultats.length; i++){

            addElement(resultats[i])
        }

    } else {

        lista.innerHTML = "Add items"
    }
})