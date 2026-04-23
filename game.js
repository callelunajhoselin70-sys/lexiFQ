let nivel = 0;
let intento = [];
let puntos = 0;

function mezclar(array) {
    return array.sort(() => Math.random() - 0.5);
}

function cargarNivel() {
    intento = [];

    document.getElementById("nivel").innerText = "Nivel " + (nivel + 1);
    document.getElementById("imagen").innerText = niveles[nivel].imagen;
    document.getElementById("frase").innerText = "";

    let contenedor = document.getElementById("palabras");
    contenedor.innerHTML = "";

    let mezcladas = mezclar([...niveles[nivel].palabras]);

    mezcladas.forEach(p => {
        let btn = document.createElement("button");
        btn.innerText = p;

        btn.onclick = () => {
            intento.push(p);
            document.getElementById("frase").innerText = intento.join(" ");
            btn.disabled = true;
        };

        contenedor.appendChild(btn);
    });
}

function verificar() {
    let correcta = niveles[nivel].correcta.join(" ");
    let usuario = intento.join(" ");

    if (usuario === correcta) {
        document.getElementById("resultado").innerText = "? Correcto";

        puntos += 20;
        document.getElementById("puntos").innerText = "Puntos: " + puntos;

        nivel++;

        let progreso = (nivel / niveles.length) * 100;
        document.getElementById("barra").style.width = progreso + "%";

        if (nivel < niveles.length) {
            setTimeout(cargarNivel, 1000);
        } else {
            document.getElementById("resultado").innerText = "?? GANASTE";
        }

    } else {
        document.getElementById("resultado").innerText = "? Intenta otra vez";

        // ayuda
        alert("?? Pista: empieza con " + niveles[nivel].correcta[0]);
    }
}