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

// 🎯 ATIVIDADES - AS IMPLEMENTAÇÕES ESTÃO NOS ARQUIVOS SEPARADOS!
// Este arquivo contém apenas as funções utilitárias.
// As funções que o aluno deve implementar estão em:
// - atividade-01.js (verificarIdade)
// - atividade-02.js (gerarTabuada)
// - atividade-03.js (mostrarListaCompras, adicionarNovoItem)
// - atividade-04.js (somar, subtrair, multiplicar, dividir, calcular)
// - atividade-05.js (iniciarJogo, verificarPalpite)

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