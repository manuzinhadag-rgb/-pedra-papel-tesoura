// Importa o Express para dentro do projeto
const express = require("express");

// Cria uma aplicação utilizando o Express
const app = express();

// Permite que o servidor receba informações em formato JSON
app.use(express.json());

// Diz ao Express que os arquivos do nosso site
// estão dentro da pasta "public"
app.use(express.static("public"));

// O método POST será utilizado porque
// o jogador irá enviar uma informação para o servidor
app.post("/jogar", (req, res) => {

    // Pega a jogada enviada pelo jogador
    // e guarda dentro da variável "jogador"
    const jogador = req.body.jogada;

    // Cria uma lista contendo as três opções do jogo
    const opcoes = ["pedra", "papel", "tesoura"];

    // Escolhe uma opção aleatoriamente
    const computador =
        opcoes[Math.floor(Math.random() * 3)];

    // Criamos uma variável para guardar
    // o resultado da partida
    let resultado;

    // Verifica se jogador e computador
    // escolheram a mesma opção
    if (jogador === computador) {

        // Se forem iguais, temos um empate
        resultado = "Empate!";

    }

    // Verifica se o jogador venceu
    else if (
        // Pedra vence Tesoura
        (jogador === "pedra" && computador === "tesoura") ||

        // Papel vence Pedra
        (jogador === "papel" && computador === "pedra") ||

        // Tesoura vence Papel
        (jogador === "tesoura" && computador === "papel")
    ) {

        // Guarda a mensagem de vitória
        resultado = "Você venceu!";

    }

    // Se não foi empate e o jogador não venceu,
    // então o computador venceu
    else {

        resultado = "Computador venceu!";

    }

    // Envia uma resposta para o navegador
    // O servidor envia um objeto JSON
    // contendo as informações da partida
    res.json({

        // Envia a jogada do jogador
        jogador: jogador,

        // Envia a jogada do computador
        computador: computador,

        // Envia o resultado
        resultado: resultado
    });

});

// Inicia o servidor na porta 3000
app.listen(3000, () => {

    // Mostra uma mensagem no terminal
    console.log("Servidor funcionando em http://localhost:3000");

});