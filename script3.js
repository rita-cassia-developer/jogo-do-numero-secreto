
function resultadoJogo() {
    let numSec = Math.floor(Math.random() * 10) + 1;
    let palpite = document.getElementById("palpite").value;

if (numSec == palpite) {
    document.getElementById("texto").innerText = "Acertou!";
} 
    else {
    document.getElementById("texto").innerText = "Errou!";
}
}
