// Guarda a quantidade de vitórias do jogador
let pontosJogador = 0;

// Guarda a quantidade de vitórias do computador
let pontosComputador = 0;

// Cria a função jogar()
// Essa função recebe a escolha feita pelo jogador
async function jogar(jogada) {

    // Envia uma requisição para o servidor
    const resposta = await fetch("/jogar", {

        // Informa que estamos enviando dados
        method: "POST",

        // Informa que os dados serão enviados em JSON
        headers: {
            "Content-Type": "application/json"
        },

        // Converte a jogada para JSON
        body: JSON.stringify({
            jogada: jogada
        })
    });

    // Converte a resposta do servidor para JSON
    const dados = await resposta.json();

    // Mostra a jogada do jogador
    document.getElementById("jogador").textContent =
        dados.jogador;

    // Mostra a jogada do computador
    document.getElementById("computador").textContent =
        dados.computador;

    // Mostra o resultado da partida
    document.getElementById("resultado").textContent =
        dados.resultado;

    // Verifica se o jogador venceu
    if (dados.resultado === "Você venceu!") {

        // Aumenta um ponto para o jogador
        pontosJogador++;

    }

    // Verifica se o computador venceu
    else if (dados.resultado === "Computador venceu!") {

        // Aumenta um ponto para o computador
        pontosComputador++;

    }

    // Atualiza o placar do jogador
    document.getElementById("pontosJogador").textContent =
        pontosJogador;

    // Atualiza o placar do computador
    document.getElementById("pontosComputador").textContent =
        pontosComputador;
}