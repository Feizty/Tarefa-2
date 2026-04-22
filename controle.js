function jogar_novamente(){
    setTimeout(() => {
        if (confirm("Deseja jogar novamente?")){
        numero_aleatorio = aleatorio(0,100);
        tentativas = 10;
        console.log(numero_aleatorio);
        document.getElementById("resultados").textContent = ""
        document.getElementById("tentativas").textContent = "O número de tentativas é " + tentativas;
        }
    }, 500);
}

function aleatorio(min,max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function jogo(){
    let palpite = document.getElementById("palpite").value;
    if ((palpite >= 0 && palpite <= 100)&&(tentativas>0)){

        if (palpite == numero_aleatorio){
            document.getElementById("resultados").textContent = "Você acertou"
            console.log("Acertou")
            jogar_novamente();
        }
        
        else{
            tentativas --;
            if (palpite > numero_aleatorio){
                document.getElementById("resultados").textContent = "Você errou, tente novamente.  O número secreto é menor";
            }
            else if (palpite < numero_aleatorio){
                document.getElementById("resultados").textContent = "Você errou, tente novamente. O número secreto é maior";
            }
            
            console.log("Você errou, você ainda tem "+ tentativas + " tentativas");
            document.getElementById("tentativas").textContent ="O número de tentativas é " + tentativas;
            
            if(tentativas<1){
                document.getElementById("tentativas").textContent = "Você perdeu, o número secreto era " + numero_aleatorio;
                document.getElementById("resultados").textContent = "Tente mais uma vez"
                jogar_novamente();
            }
        }
    }
}

let numero_aleatorio = aleatorio(0,100);
let tentativas = 10;
console.log("o numero é "+ numero_aleatorio);
