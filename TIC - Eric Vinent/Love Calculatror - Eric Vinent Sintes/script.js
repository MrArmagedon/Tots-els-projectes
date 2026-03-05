const data = null;

const xhr = new XMLHttpRequest();
xhr.withCredentials = true;

xhr.addEventListener('readystatechange', function () {
    if (this.readyState === this.DONE) {
        let respuesta = JSON.parse(this.responseText);
        console.log(respuesta);

        // Mostrar el contenedor de resultados
        const resultContainer = document.getElementById("result-container");
        resultContainer.style.display = "block"; // Hacer visible el contenedor

        // Mostrar el porcentaje
        const percentage = document.getElementById("percentage");
        percentage.innerHTML = "Percentage: " + respuesta.percentage + "%";

        // Mostrar el análisis
        const analysis = document.getElementById("analysis");
        analysis.innerHTML = "Analysis: " + respuesta.analysis;

        // Mostrar el mensaje con emojis dependiendo del porcentaje
        const message = document.getElementById("message");
        const percentageValue = parseInt(respuesta.percentage);

        if (percentageValue < 50) {
            message.innerHTML = "Message: 😢 Maybe better next time... 😔";
            showEmoji('sad'); // Muestra el emoji triste
        } else if (percentageValue >= 50 && percentageValue <= 75) {
            message.innerHTML = "Message: 🙂 There is hope! 💫";
            showEmoji('hope'); // Muestra el emoji de esperanza
        } else {
            message.innerHTML = "Message: 💖 You two are a perfect match! 🥰";
            showEmoji('love'); // Muestra el emoji de amor
        }

        // Mostrar los consejos
        const tips = document.getElementById("tips");
        tips.innerHTML = "Tips: " + respuesta.tips;
    }
});

// Función para mostrar el emoji o imagen dependiendo del porcentaje
function showEmoji(type) {
    const emojiContainer = document.getElementById("emoji-container");
    emojiContainer.innerHTML = ''; // Limpiar el contenedor antes de agregar el nuevo contenido

    let emoji = '';

    if (type === 'sad') {
        emoji = '😢'; // Emoji triste
    } else if (type === 'hope') {
        emoji = '🙂'; // Emoji de esperanza
    } else if (type === 'love') {
        emoji = '💖'; // Emoji de amor
    }

    // Mostrar el emoji grande con la clase 'emoji-large'
    emojiContainer.innerHTML = `<span class="emoji-large">${emoji}</span>`;
}

window.addEventListener("load", (event) => {
    document.getElementById("calc").addEventListener("click", function () {
        let nom1 = document.getElementById("n1").value;
        let nom2 = document.getElementById("n2").value;

        xhr.open('GET', 'https://love-calculator.p.rapidapi.com/LoveCalculator/calculate?FirstName=' + nom1 + '&SecondName=' + nom2);
        xhr.setRequestHeader('x-rapidapi-key', '34bc977ce7mshe8ece33de148c55p12ea9ajsn4e532717805d');
        xhr.setRequestHeader('x-rapidapi-host', 'love-calculator.p.rapidapi.com');
        xhr.setRequestHeader('X-API-KEY', 'de305d54-75b4-431b-adb2-eb6b9e546014');

        xhr.send(data);
    })
});
