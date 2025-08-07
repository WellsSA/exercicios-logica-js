// 🛠️ FUNÇÕES UTILITÁRIAS - NÃO PRECISA ENTENDER ESTAS FUNÇÕES
// Estas funções facilitam a visualização dos resultados

/**
 * Mostra uma mensagem de sucesso (verde)
 */
function mostrarSucesso(elementoId, mensagem) {
    const elemento = document.getElementById(elementoId);
    elemento.className = 'resultado sucesso';
    elemento.innerHTML = mensagem;
}

/**
 * Mostra uma mensagem de erro (vermelho)
 */
function mostrarErro(elementoId, mensagem) {
    const elemento = document.getElementById(elementoId);
    elemento.className = 'resultado erro';
    elemento.innerHTML = mensagem;
}

/**
 * Mostra uma mensagem informativa (azul)
 */
function mostrarInfo(elementoId, mensagem) {
    const elemento = document.getElementById(elementoId);
    elemento.className = 'resultado info';
    elemento.innerHTML = mensagem;
}

/**
 * Limpa o conteúdo de um elemento
 */
function limparResultado(elementoId) {
    const elemento = document.getElementById(elementoId);
    elemento.innerHTML = '';
    elemento.className = 'resultado';
}

/**
 * Adiciona um item visual à lista
 */
function adicionarItemLista(elementoId, texto, destacar = false) {
    const elemento = document.getElementById(elementoId);
    
    // Criar container da lista se não existir
    let lista = elemento.querySelector('.lista-visual');
    if (!lista) {
        lista = document.createElement('div');
        lista.className = 'lista-visual';
        elemento.appendChild(lista);
    }
    
    // Criar item da lista
    const item = document.createElement('div');
    item.className = destacar ? 'item-lista item-destacado' : 'item-lista';
    item.textContent = texto;
    lista.appendChild(item);
}

/**
 * Atualiza um contador visual
 */
function atualizarContador(elementoId, valor) {
    const elemento = document.getElementById(elementoId);
    elemento.textContent = `Tentativas: ${valor}`;
}

// 🎯 ATIVIDADES - AQUI É ONDE VOCÊ VAI PROGRAMAR!

// ===== ATIVIDADE 1: VARIÁVEIS E CONDICIONAIS =====
function verificarIdade(idade) {
    // 🧠 SUA LÓGICA AQUI:
    // Use if, else if, else para verificar:
    // - Se idade >= 21: pode dirigir, votar E beber
    // - Se idade >= 18: pode dirigir e votar, mas não beber
    // - Se idade < 18: ainda não pode dirigir
    
    if (idade >= 21) {
        mostrarSucesso('resultado1', `Idade ${idade}: Pode dirigir, votar E beber! 🚗🗳️🍺`);
    } else if (idade >= 18) {
        mostrarInfo('resultado1', `Idade ${idade}: Pode dirigir e votar, mas não beber. 🚗🗳️`);
    } else {
        mostrarErro('resultado1', `Idade ${idade}: Ainda não pode dirigir. 👶`);
    }
}

function atividade1() {
    const idade = parseInt(document.getElementById('idade').value);
    
    if (isNaN(idade) || idade < 0) {
        mostrarErro('resultado1', 'Por favor, digite uma idade válida!');
        return;
    }
    
    verificarIdade(idade);
}

// ===== ATIVIDADE 2: LOOPS (FOR) =====
function gerarTabuada(numero) {
    limparResultado('resultado2');
    
    // 🧠 SUA LÓGICA AQUI:
    // Use um loop for de 1 até 10
    // Para cada número i, calcule: numero * i
    // Use adicionarItemLista() para mostrar cada resultado
    
    for (let i = 1; i <= 10; i++) {
        let resultado = numero * i;
        adicionarItemLista('resultado2', `${numero} x ${i} = ${resultado}`);
    }
}

function atividade2() {
    const numero = parseInt(document.getElementById('numeroTabuada').value);
    
    if (isNaN(numero) || numero < 1 || numero > 10) {
        mostrarErro('resultado2', 'Por favor, digite um número entre 1 e 10!');
        return;
    }
    
    gerarTabuada(numero);
}

// ===== ATIVIDADE 3: ARRAYS E LOOPS =====
let listaCompras = ['Arroz', 'Feijão', 'Carne', 'Leite', 'Pão'];
let itensCaros = ['Carne', 'Salmão', 'Queijo', 'Camarão', 'Picanha'];

function mostrarListaCompras() {
    limparResultado('resultado3');
    
    // 🧠 SUA LÓGICA AQUI:
    // Use um loop for para percorrer listaCompras
    // Para cada item, verifique se está na lista de itensCaros
    // Use adicionarItemLista() com destacar=true para itens caros
    
    for (let i = 0; i < listaCompras.length; i++) {
        let item = listaCompras[i];
        let ehCaro = false;
        
        // Verificar se o item é caro
        for (let j = 0; j < itensCaros.length; j++) {
            if (item === itensCaros[j]) {
                ehCaro = true;
                break;
            }
        }
        
        adicionarItemLista('resultado3', item, ehCaro);
    }
}

function adicionarItem() {
    const novoItem = document.getElementById('novoItem').value.trim();
    
    if (novoItem === '') {
        mostrarErro('resultado3', 'Digite um item válido!');
        return;
    }
    
    // 🧠 SUA LÓGICA AQUI:
    // Adicione o novoItem ao array listaCompras
    // Dica: use o método push()
    
    listaCompras.push(novoItem);
    document.getElementById('novoItem').value = '';
    mostrarSucesso('resultado3', `Item "${novoItem}" adicionado à lista!`);
}

function destacarCaros() {
    // Esta função mostra apenas os itens caros
    limparResultado('resultado3');
    
    let encontrouCaros = false;
    
    for (let i = 0; i < listaCompras.length; i++) {
        let item = listaCompras[i];
        
        for (let j = 0; j < itensCaros.length; j++) {
            if (item === itensCaros[j]) {
                adicionarItemLista('resultado3', `💰 ${item} (CARO)`, true);
                encontrouCaros = true;
                break;
            }
        }
    }
    
    if (!encontrouCaros) {
        mostrarInfo('resultado3', 'Nenhum item caro encontrado na lista!');
    }
}

function atividade3() {
    mostrarListaCompras();
}

// ===== ATIVIDADE 4: FUNÇÕES =====
function somar(a, b) {
    // 🧠 SUA LÓGICA AQUI:
    // Retorne a soma de a + b
    return a + b;
}

function subtrair(a, b) {
    // 🧠 SUA LÓGICA AQUI:
    // Retorne a subtração de a - b
    return a - b;
}

function multiplicar(a, b) {
    // 🧠 SUA LÓGICA AQUI:
    // Retorne a multiplicação de a * b
    return a * b;
}

function dividir(a, b) {
    // 🧠 SUA LÓGICA AQUI:
    // Verifique se b é zero (divisão por zero é erro!)
    // Se b for zero, retorne uma mensagem de erro
    // Senão, retorne a divisão de a / b
    
    if (b === 0) {
        return 'Erro: Divisão por zero!';
    }
    return a / b;
}

function calcular(num1, operacao, num2) {
    let resultado;
    
    // 🧠 SUA LÓGICA AQUI:
    // Use if/else if para cada operação (+, -, *, /)
    // Chame a função correspondente para cada operação
    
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
    
    // Mostrar o resultado
    if (typeof resultado === 'string' && resultado.includes('Erro')) {
        mostrarErro('resultado4', resultado);
    } else {
        mostrarSucesso('resultado4', `${num1} ${operacao} ${num2} = ${resultado}`);
    }
}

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

// ===== ATIVIDADE 5: PROJETO FINAL - JOGO DE ADIVINHAÇÃO =====
let numeroSecreto = 0;
let tentativas = 0;
let jogoAtivo = false;

function iniciarJogo() {
    // 🧠 SUA LÓGICA AQUI:
    // Gere um número aleatório entre 1 e 100
    // Dica: Math.random() gera número entre 0 e 1
    // Math.floor() remove as casas decimais
    // Fórmula: Math.floor(Math.random() * 100) + 1
    
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 0;
    jogoAtivo = true;
    
    mostrarInfo('resultado5', '🎮 Jogo iniciado! Tente adivinhar o número entre 1 e 100.');
    atualizarContador('contador5', tentativas);
    document.getElementById('palpite').value = '';
}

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
    
    if (palpite === numeroSecreto) {
        mostrarSucesso('resultado5', `🎉 Parabéns! Você acertou o número ${numeroSecreto} em ${tentativas} tentativas!`);
        jogoAtivo = false;
    } else if (palpite < numeroSecreto) {
        mostrarInfo('resultado5', `📈 Muito baixo! O número é maior que ${palpite}. Tente novamente!`);
    } else {
        mostrarInfo('resultado5', `📉 Muito alto! O número é menor que ${palpite}. Tente novamente!`);
    }
    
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

// 🎉 FUNÇÕES DE DEMONSTRAÇÃO - Para mostrar conceitos
function exemploVariaveis() {
    // Demonstra diferentes tipos de variáveis
    let nome = "João";           // String (texto)
    let idade = 25;              // Number (número)
    let temCarteira = true;      // Boolean (verdadeiro/falso)
    let salario = 2500.50;       // Number com decimais
    
    console.log("Exemplos de variáveis:");
    console.log("Nome:", nome, "(tipo:", typeof nome, ")");
    console.log("Idade:", idade, "(tipo:", typeof idade, ")");
    console.log("Tem carteira:", temCarteira, "(tipo:", typeof temCarteira, ")");
    console.log("Salário:", salario, "(tipo:", typeof salario, ")");
}

function exemploArrays() {
    // Demonstra operações com arrays
    let frutas = ["maçã", "banana", "laranja"];
    
    console.log("Array original:", frutas);
    console.log("Primeiro item:", frutas[0]);
    console.log("Tamanho do array:", frutas.length);
    
    // Adicionar item
    frutas.push("uva");
    console.log("Após adicionar uva:", frutas);
    
    // Remover último item
    let ultimaFruta = frutas.pop();
    console.log("Fruta removida:", ultimaFruta);
    console.log("Array final:", frutas);
}

// Executar exemplos no console quando a página carregar
window.addEventListener('load', function() {
    console.log("🎯 Bem-vindo às Atividades de Lógica de Programação!");
    console.log("📚 Execute exemploVariaveis() e exemploArrays() no console para ver demonstrações.");
    console.log("💡 Abra as abas 'Dica da Lógica' em cada atividade para entender o código.");
});