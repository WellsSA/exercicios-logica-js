// 🔄 ATIVIDADE 2: LOOPS (FOR) - TABUADA VISUAL
// Objetivo: Criar uma tabuada visual usando loop for

/**
 * Função para gerar uma tabuada visual
 * @param {number} numero - O número para gerar a tabuada
 */
function gerarTabuada(numero) {
    limparResultado('resultado2');
    
    // 🧠 SUA LÓGICA AQUI:
    // Use um loop for de 1 até 10
    // Para cada número i, calcule: numero * i
    // Use adicionarItemLista() para mostrar cada resultado
    
    // Dicas:
    // - Use for (let i = 1; i <= 10; i++) para o loop
    // - Calcule o resultado: let resultado = numero * i
    // - Use adicionarItemLista('resultado2', `${numero} x ${i} = ${resultado}`)
    
    // Exemplo de estrutura:
    // for (let i = 1; i <= 10; i++) {
    //     let resultado = numero * i;
    //     adicionarItemLista('resultado2', `${numero} x ${i} = ${resultado}`);
    // }
    
    // ✅ SOLUÇÃO COMPLETA:
    for (let i = 1; i <= 10; i++) {
        let resultado = numero * i;
        adicionarItemLista('resultado2', `${numero} x ${i} = ${resultado}`);
    }
}

// ⚠️ NÃO MODIFIQUE O CÓDIGO ABAIXO - É PARA CONECTAR COM A INTERFACE
function atividade2() {
    const numero = parseInt(document.getElementById('numeroTabuada').value);
    
    if (isNaN(numero) || numero < 1 || numero > 10) {
        mostrarErro('resultado2', 'Por favor, digite um número entre 1 e 10!');
        return;
    }
    
    gerarTabuada(numero);
}