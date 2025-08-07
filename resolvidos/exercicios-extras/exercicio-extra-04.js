// 📊 EXERCÍCIO EXTRA 4: CALCULADORA DE MÉDIA
// Nível: MÉDIO
// Objetivo: Calcular média, maior e menor valor de uma lista de números

/**
 * Função para calcular estatísticas de uma lista de números
 * @param {string} numerosTexto - String com números separados por vírgula
 */
function calcularEstatisticas(numerosTexto) {
    // Converter texto em array de números (não modifique esta parte)
    let numeros = numerosTexto.split(',').map(num => parseFloat(num.trim()));
    
    // Verificar se todos são números válidos (não modifique esta parte)
    for (let i = 0; i < numeros.length; i++) {
        if (isNaN(numeros[i])) {
            mostrarErro('resultado-ex4', 'Por favor, digite apenas números válidos separados por vírgula!');
            return;
        }
    }
    
    // 🧠 SUA LÓGICA AQUI:
    // 1. Calcule a soma de todos os números
    // 2. Calcule a média (soma / quantidade)
    // 3. Encontre o maior número
    // 4. Encontre o menor número
    
    // Dicas para calcular a soma:
    // let soma = 0;
    // for (let i = 0; i < numeros.length; i++) {
    //     soma += numeros[i];
    // }
    
    // Dicas para encontrar maior e menor:
    // let maior = numeros[0];
    // let menor = numeros[0];
    // for (let i = 1; i < numeros.length; i++) {
    //     if (numeros[i] > maior) maior = numeros[i];
    //     if (numeros[i] < menor) menor = numeros[i];
    // }
    
    // ✅ SOLUÇÃO COMPLETA:
    // Calcular soma
    let soma = 0;
    for (let i = 0; i < numeros.length; i++) {
        soma += numeros[i];
    }
    
    // Calcular média
    let media = soma / numeros.length;
    
    // Encontrar maior e menor
    let maior = numeros[0];
    let menor = numeros[0];
    for (let i = 1; i < numeros.length; i++) {
        if (numeros[i] > maior) maior = numeros[i];
        if (numeros[i] < menor) menor = numeros[i];
    }
    // Não modifique o código abaixo
    mostrarSucesso('resultado-ex4', 
        `📊 <strong>Estatísticas dos Números</strong><br>
         Números: [${numeros.join(', ')}]<br>
         Quantidade: ${numeros.length}<br>
         Soma: ${soma}<br>
         Média: ${media.toFixed(2)}<br>
         Maior: ${maior}<br>
         Menor: ${menor}`);
}

// ⚠️ NÃO MODIFIQUE O CÓDIGO ABAIXO - É PARA CONECTAR COM A INTERFACE
function exercicio4() {
    const numerosTexto = document.getElementById('numeros').value.trim();
    
    if (numerosTexto === '') {
        mostrarErro('resultado-ex4', 'Digite alguns números!');
        return;
    }
    
    calcularEstatisticas(numerosTexto);
}