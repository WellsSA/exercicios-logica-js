// 🎮 ATIVIDADE 5: PROJETO FINAL - JOGO DE ADIVINHAÇÃO
// Objetivo: Combinar todos os conceitos em um jogo interativo

// Variáveis globais do jogo
let numeroSecreto = 0;
let tentativas = 0;
let jogoAtivo = false;

/**
 * Função para iniciar um novo jogo
 */
function iniciarJogo() {
    // 🧠 SUA LÓGICA AQUI:
    // Gere um número aleatório entre 1 e 100
    // Dica: Math.random() gera número entre 0 e 1
    // Math.floor() remove as casas decimais
    // Fórmula: Math.floor(Math.random() * 100) + 1
    
    // Exemplo:
    // numeroSecreto = Math.floor(Math.random() * 100) + 1;
    // tentativas = 0;
    // jogoAtivo = true;
    
    // ✅ SOLUÇÃO COMPLETA:
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 0;
    jogoAtivo = true;
    // Não modifique o código abaixo
    mostrarInfo('resultado5', '🎮 Jogo iniciado! Tente adivinhar o número entre 1 e 100.');
    atualizarContador('contador5', tentativas);
    document.getElementById('palpite').value = '';
}

/**
 * Função para verificar o palpite do jogador
 */
function verificarPalpite() {
    if (!jogoAtivo) {
        mostrarErro('resultado5', 'Inicie um novo jogo primeiro!');
        return;
    }
    
    const palpite = parseInt(document.getElementById('palpite').value);
    
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mostrarErro('resultado5', 'Digite um número válido entre 1 e 100!');
        return;
    }
    
    tentativas++;
    
    // 🧠 SUA LÓGICA AQUI:
    // Compare o palpite com numeroSecreto
    // Se igual: jogador ganhou!
    // Se palpite < numeroSecreto: "muito baixo"
    // Se palpite > numeroSecreto: "muito alto"
    
    // Dicas:
    // if (palpite === numeroSecreto) {
    //     mostrarSucesso('resultado5', `🎉 Parabéns! Você acertou o número ${numeroSecreto} em ${tentativas} tentativas!`);
    //     jogoAtivo = false;
    // } else if (palpite < numeroSecreto) {
    //     mostrarInfo('resultado5', `📈 Muito baixo! O número é maior que ${palpite}. Tente novamente!`);
    // } else {
    //     mostrarInfo('resultado5', `📉 Muito alto! O número é menor que ${palpite}. Tente novamente!`);
    // }
    
    // ✅ SOLUÇÃO COMPLETA:
    if (palpite === numeroSecreto) {
        mostrarSucesso('resultado5', `🎉 Parabéns! Você acertou o número ${numeroSecreto} em ${tentativas} tentativas!`);
        jogoAtivo = false;
    } else if (palpite < numeroSecreto) {
        mostrarInfo('resultado5', `📈 Muito baixo! O número é maior que ${palpite}. Tente novamente!`);
    } else {
        mostrarInfo('resultado5', `📉 Muito alto! O número é menor que ${palpite}. Tente novamente!`);
    }
    // Não modifique o código abaixo
    atualizarContador('contador5', tentativas);
    document.getElementById('palpite').value = '';
    
    // Dica extra após muitas tentativas
    if (tentativas >= 10 && jogoAtivo) {
        const diferenca = Math.abs(palpite - numeroSecreto);
        if (diferenca <= 5) {
            mostrarInfo('resultado5', '🔥 Você está muito perto!');
        } else if (diferenca <= 15) {
            mostrarInfo('resultado5', '👍 Você está se aproximando!');
        }
    }
}