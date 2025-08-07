// 🔢 EXERCÍCIO EXTRA 1: NÚMEROS PARES E ÍMPARES
// Nível: FÁCIL
// Objetivo: Criar uma lista visual separando números pares e ímpares

/**
 * Função para gerar uma lista de números pares e ímpares
 * @param {number} inicio - Número inicial do intervalo
 * @param {number} fim - Número final do intervalo
 */
function gerarParesImpares(inicio, fim) {
    limparResultado('resultado-ex1');
    
    // 🧠 SUA LÓGICA AQUI:
    // Use um loop for para percorrer de 'inicio' até 'fim'
    // Para cada número, verifique se é par ou ímpar
    // Use o operador % (módulo) para verificar: se i % 2 === 0, é par
    // Use adicionarItemListaCustom() para adicionar à lista visual
    
    // Dicas:
    // - for (let i = inicio; i <= fim; i++) para o loop
    // - if (i % 2 === 0) para verificar se é par
    // - adicionarItemListaCustom('resultado-ex1', i + ' (PAR)', 'item-par') para pares
    // - adicionarItemListaCustom('resultado-ex1', i + ' (ÍMPAR)', 'item-impar') para ímpares
    
    // Exemplo de estrutura:
    // for (let i = inicio; i <= fim; i++) {
    //     if (i % 2 === 0) {
    //         // Número par
    //         adicionarItemListaCustom('resultado-ex1', i + ' (PAR)', 'item-par');
    //     } else {
    //         // Número ímpar
    //         adicionarItemListaCustom('resultado-ex1', i + ' (ÍMPAR)', 'item-impar');
    //     }
    // }
    
    // ✅ SOLUÇÃO COMPLETA:
    for (let i = inicio; i <= fim; i++) {
        if (i % 2 === 0) {
            // Número par
            adicionarItemListaCustom('resultado-ex1', i + ' (PAR)', 'item-par');
        } else {
            // Número ímpar
            adicionarItemListaCustom('resultado-ex1', i + ' (ÍMPAR)', 'item-impar');
        }
    }
}

// ⚠️ NÃO MODIFIQUE O CÓDIGO ABAIXO - É PARA CONECTAR COM A INTERFACE
function exercicio1() {
    const inicio = parseInt(document.getElementById('numeroInicial').value);
    const fim = parseInt(document.getElementById('numeroFinal').value);
    
    if (isNaN(inicio) || isNaN(fim) || inicio > fim) {
        mostrarErro('resultado-ex1', 'Digite números válidos! O número inicial deve ser menor que o final.');
        return;
    }
    
    if (fim - inicio > 50) {
        mostrarErro('resultado-ex1', 'Intervalo muito grande! Use no máximo 50 números.');
        return;
    }
    
    gerarParesImpares(inicio, fim);
}