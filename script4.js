let numSec = Math.floor(Math.random() * 10) + 1;
console.log(numSec);
const acerto = new Audio("sons/acertou.mp3");
const erro = new Audio("sons/errou.mp3");
const gameOver = new Audio("sons/gameOver.mp3");
let tentativa = 0;
let limiteTentativas = 3;


function resultadoJogo() {
    tentativa++;

    //aqui transformamos o valor do input que era uma string, em um número
    let palpite = Number(document.getElementById("palpite").value);
    //Esta variável vai gerenciar a saída para o usuário
    let resultado = document.getElementById("texto");

    //3 sinais "===" significam que o numSec tem que ter todas as características idênticas ao valor do palpite 
    if (numSec === palpite) {
        acerto.play();
        resultado.innerText = `Acertou! Você usou ${tentativa} tentativa(s)!`;
        document.getElementById("imagem").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCiPUOCxlPBwGPUkSsaRJZKkYZ1PiLioF0Rmr_Qqy7stH0rja-FED0-nQA&s=10";
        reiniciarJogo();
    } else if (tentativa >= limiteTentativas) {
        gameOver.play();
        resultado.innerText = "Game Over! Suas tentativas acabaram.";
        document.getElementById("imagem").src = "https://images.pexels.com/photos/15246405/pexels-photo-15246405.jpeg";
        reiniciarJogo();


    } else if (palpite < numSec) {
        erro.play();
        resultado.innerText = `Errou! O número secreto é maior que ${palpite} !`;
        document.getElementById("imagem").src = "https://i1.sndcdn.com/artworks-000133255147-3vc43e-t1080x1080.jpg";
    } else {
        erro.play();
        resultado.innerText = `Errou! O número secreto é menor que ${palpite} !`;
        document.getElementById("imagem").src = "https://i1.sndcdn.com/artworks-000133255147-3vc43e-t1080x1080.jpg";
    }
}

function reiniciarJogo() {
    tentativa = 0;
    numSec = Math.floor(Math.random() * 10) + 1;
    document.getElementById("palpite").value = "";
    console.log("Novo número secreto: " + numSec);
}

