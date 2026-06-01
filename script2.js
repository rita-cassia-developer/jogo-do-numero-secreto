let numSec;
let palpite;

numSec = Math.floor(Math.random() * 10) + 1;
console.log(numSec);

palpite = prompt("Diga um número entre 1 à 10: ");

if (numSec != palpite) {
    alert("Errou feio!!");
} else {
    alert("Acertou mizerávii!!");
}
