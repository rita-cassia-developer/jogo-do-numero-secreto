
 let numSec = Math.floor(Math.random() * 10) + 1;

function resultadoJogo() {
   //aqui transformamos o valor do input que era uma string, em um número
    let palpite = Number(document.getElementById("palpite").value);
     
//3 sinais "===" significam que o numSec tem que ter todas as características idênticas ao valor do palpite 
if (numSec === palpite) {
    document.getElementById("texto").innerText = "Acertou!";
} 
    else {
    document.getElementById("texto").innerText = "Errou!";
}
}

