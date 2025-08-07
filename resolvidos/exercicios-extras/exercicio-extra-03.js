// 🔍 EXERCÍCIO EXTRA 3: NÚMEROS PRIMOS
// Nível: MÉDIO
// Objetivo: Encontrar todos os números primos em um intervalo

/**
 * Função para verificar se um número é primo
 * @param {number} numero - O número a ser verificado
 * @returns {boolean} - true se for primo, false se não for
 */
function ehPrimo(numero) {
    // 🧠 SUA LÓGICA AQUI:
    // Um número primo só é divisível por 1 e por ele mesmo
    // Números menores que 2 não são primos
    // Use um loop para testar divisores de 2 até numero-1
    // Se encontrar algum divisor, não é primo
    
    // Dicas:
    // - if (numero < 2) return false; para números menores que 2
    // - for (let i = 2; i < numero; i++) para testar divisores
    // - if (numero % i === 0) return false; se encontrar divisor
    // - return true; se não encontrar nenhum divisor
    
    // Exemplo de estrutura:
    // if (numero < 2) return false;
    // 
    // for (let i = 2; i < numero; i++) {
    //     if (numero % i === 0) {
    //         return false; // Tem divisor, não é primo
    //     }
    // }
    // return true; // É primo
    
    // ✅ SOLUÇÃO COMPLETA:
    if (numero < 2) return false;
    
    for (let i = 2; i < numero; i++) {
        if (numero % i === 0) {
            return false; // Tem divisor, não é primo
        }
    }
    return true; // É primo
}

/**
 * Função para encontrar números primos em um intervalo
 * @param {number} inicio - Número inicial do intervalo
 * @param {number} fim - Número final do intervalo
 */
function encontrarPrimos(inicio, fim) {
    limparResultado('resultado-ex3');
    let primos = [];
    
    // 🧠 SUA LÓGICA AQUI:
    // Use um loop for para percorrer de 'inicio' até 'fim'
    // Para cada número, use a função ehPrimo() para verificar
    // Se for primo, adicione à lista de primos e à visualização
    
    // Dicas:
    // - for (let i = inicio; i <= fim; i++) para o loop
    // - if (ehPrimo(i)) para verificar se é primo
    // - primos.push(i) para adicionar à lista
    // - adicionarItemListaCustom('resultado-ex3', i + ' (PRIMO)', 'item-primo') para visualizar
    
    // Exemplo de estrutura:
    // for (let i = inicio; i <= fim; i++) {
    //     if (ehPrimo(i)) {
    //         primos.push(i);
    //         adicionarItemListaCustom('resultado-ex3', i + ' (PRIMO)', 'item-primo');
    //     }
    // }
    
    // ✅ SOLUÇÃO COMPLETA:
    for (let i = inicio; i <= fim; i++) {
        if (ehPrimo(i)) {
            primos.push(i);
            adicionarItemListaCustom('resultado-ex3', i + ' (PRIMO)', 'item-primo');
        }
    }
    // Não modifique o código abaixo
    if (primos.length === 0) {
        mostrarInfo('resultado-ex3', 'Nenhum número primo encontrado neste intervalo.');
    } else {
        mostrarInfo('resultado-ex3', `Encontrados ${primos.length} números primos: ${primos.join(', ')}`);
    }
}

// ⚠️ NÃO MODIFIQUE O CÓDIGO ABAIXO - É PARA CONECTAR COM A INTERFACE
function exercicio3() {
    const inicio = parseInt(document.getElementById('primoInicio').value);
    const fim = parseInt(document.getElementById('primoFim').value);
    
    if (isNaN(inicio) || isNaN(fim) || inicio > fim || inicio < 1) {
        mostrarErro('resultado-ex3', 'Digite números válidos! O número inicial deve ser menor que o final e maior que 0.');
        return;
    }
    
    if (fim - inicio > 100) {
        mostrarErro('resultado-ex3', 'Intervalo muito grande! Use no máximo 100 números.');
        return;
    }
    
    encontrarPrimos(inicio, fim);
}