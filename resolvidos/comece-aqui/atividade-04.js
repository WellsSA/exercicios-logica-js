// 🧮 ATIVIDADE 4: FUNÇÕES - CALCULADORA VISUAL
// Objetivo: Criar funções para operações matemáticas básicas

/**
 * Função para somar dois números
 * @param {number} a - Primeiro número
 * @param {number} b - Segundo número
 * @returns {number} - Resultado da soma
 */
function somar(a, b) {
    // 🧠 SUA LÓGICA AQUI:
    // Retorne a soma de a + b
    
    // ✅ SOLUÇÃO COMPLETA:
    return a + b;
}

/**
 * Função para subtrair dois números
 * @param {number} a - Primeiro número
 * @param {number} b - Segundo número
 * @returns {number} - Resultado da subtração
 */
function subtrair(a, b) {
    // 🧠 SUA LÓGICA AQUI:
    // Retorne a subtração de a - b
    
    // ✅ SOLUÇÃO COMPLETA:
    return a - b;
}

/**
 * Função para multiplicar dois números
 * @param {number} a - Primeiro número
 * @param {number} b - Segundo número
 * @returns {number} - Resultado da multiplicação
 */
function multiplicar(a, b) {
    // 🧠 SUA LÓGICA AQUI:
    // Retorne a multiplicação de a * b
    
    // ✅ SOLUÇÃO COMPLETA:
    return a * b;
}

/**
 * Função para dividir dois números
 * @param {number} a - Primeiro número
 * @param {number} b - Segundo número
 * @returns {number|string} - Resultado da divisão ou mensagem de erro
 */
function dividir(a, b) {
    // 🧠 SUA LÓGICA AQUI:
    // Verifique se b é zero (divisão por zero é erro!)
    // Se b for zero, retorne uma mensagem de erro
    // Senão, retorne a divisão de a / b
    
    // Dica:
    // if (b === 0) {
    //     return 'Erro: Divisão por zero!';
    // }
    // return a / b;
    
    // ✅ SOLUÇÃO COMPLETA:
    if (b === 0) {
        return 'Erro: Divisão por zero!';
    }
    return a / b;
}

/**
 * Função principal que executa o cálculo baseado na operação escolhida
 * @param {number} num1 - Primeiro número
 * @param {string} operacao - Operação (+, -, *, /)
 * @param {number} num2 - Segundo número
 */
function calcular(num1, operacao, num2) {
    let resultado;
    
    // 🧠 SUA LÓGICA AQUI:
    // Use if/else if para cada operação (+, -, *, /)
    // Chame a função correspondente para cada operação
    
    // Dicas:
    // if (operacao === '+') {
    //     resultado = somar(num1, num2);
    // } else if (operacao === '-') {
    //     resultado = subtrair(num1, num2);
    // } else if (operacao === '*') {
    //     resultado = multiplicar(num1, num2);
    // } else if (operacao === '/') {
    //     resultado = dividir(num1, num2);
    // } else {
    //     resultado = 'Operação inválida!';
    // }
    
    // ✅ SOLUÇÃO COMPLETA:
    if (operacao === '+') {
        resultado = somar(num1, num2);
    } else if (operacao === '-') {
        resultado = subtrair(num1, num2);
    } else if (operacao === '*') {
        resultado = multiplicar(num1, num2);
    } else if (operacao === '/') {
        resultado = dividir(num1, num2);
    } else {
        resultado = 'Operação inválida!';
    }
    // Mostrar o resultado (não modifique esta parte)
    if (typeof resultado === 'string' && resultado.includes('Erro')) {
        mostrarErro('resultado4', resultado);
    } else {
        mostrarSucesso('resultado4', `${num1} ${operacao} ${num2} = ${resultado}`);
    }
}

// ⚠️ NÃO MODIFIQUE O CÓDIGO ABAIXO - É PARA CONECTAR COM A INTERFACE
function atividade4() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const operacao = document.getElementById('operacao').value;
    
    if (isNaN(num1) || isNaN(num2)) {
        mostrarErro('resultado4', 'Por favor, digite números válidos!');
        return;
    }
    
    calcular(num1, operacao, num2);
}