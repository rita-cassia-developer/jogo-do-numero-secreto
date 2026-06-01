//1º Etapa- Obter número secreto;
// Declaramos uma variavel para guardar este tipo de dados primitivos.
let numSec = 6;

//2º Etapa - Obter palpite do usuario;
// Declaramos uma variavel para guardar o palpite do usuario.
let palpite = prompt("Digite seu palpite");

//3º Etapa - Processar dados e parâmetros e enviar respostas;
if(numSec == palpite){
    //4º Etapa - informar usuario da respostas;
    alert("Você Acertou!!!");
} else {
    alert("Você errou!!!");
}
