let currentWord = "";
let currentIndex = 0;
let score = 0;
let enemyLife = 100;
let level = 1;

function shuffle(array){
    return array.sort(() => Math.random() - 0.5);
}

function speak(text){
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "es-ES";
    speech.rate = 0.8;
    speech.pitch = 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}

function loadWord(){
    currentWord = "";
    const item = palabras[currentIndex];

    document.getElementById("definition").innerText = item.pista;
    document.getElementById("wordBox").innerText = "";
    document.getElementById("message").innerText = "";

    let letters = item.palabra.toUpperCase().split("");
    letters = shuffle(letters);

    const container = document.getElementById("letters");
    container.innerHTML = "";

    letters.forEach(letter=>{
        const btn = document.createElement("div");
        btn.className = "letter";
        btn.innerText = letter;

        btn.onclick = ()=>{
            currentWord += letter.toLowerCase();
            document.getElementById("wordBox").innerText = currentWord.toUpperCase();
            btn.style.visibility = "hidden";
            speak(letter);
        };

        container.appendChild(btn);
    });

    setTimeout(()=>{
        speak(item.pista);
    },500);
}

function checkWord(){
    const correct = palabras[currentIndex].palabra;

    if(currentWord === correct){
        score += 10;
        enemyLife -= 10;
        document.getElementById("message").innerText = "? Correcto";
        speak("Correcto. " + correct);
    }else{
        document.getElementById("message").innerText = "? Incorrecto";
        speak("Incorrecto. La palabra era " + correct);
    }

    if(enemyLife <= 0){
        level++;
        enemyLife = 100;
        document.getElementById("message").innerText = "?? Nuevo nivel";
        speak("Nuevo nivel");
    }

    currentIndex++;
    if(currentIndex >= palabras.length){
        currentIndex = 0;
    }

    updateUI();

    setTimeout(loadWord,1500);
}

function updateUI(){
    document.getElementById("score").innerText = score;
    document.getElementById("enemyLife").innerText = enemyLife;
    document.getElementById("level").innerText = level;
}

loadWord();
updateUI();