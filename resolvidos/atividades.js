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

// 🎯 SOLUÇÕES COMPLETAS - PASTA RESOLVIDOS
// Este arquivo contém as funções utilitárias para visualização.
// As implementações completas das atividades estão em:
// - comece-aqui/atividade-01.js (verificarIdade) ✅ RESOLVIDO
// - comece-aqui/atividade-02.js (gerarTabuada) ✅ RESOLVIDO
// - comece-aqui/atividade-03.js (mostrarListaCompras, adicionarNovoItem) ✅ RESOLVIDO
// - comece-aqui/atividade-04.js (somar, subtrair, multiplicar, dividir, calcular) ✅ RESOLVIDO
// - comece-aqui/atividade-05.js (iniciarJogo, verificarPalpite) ✅ RESOLVIDO
//
// E os exercícios extras em:
// - exercicios-extras/exercicio-extra-01.js (gerarParesImpares) ✅ RESOLVIDO
// - exercicios-extras/exercicio-extra-02.js (contarVogais) ✅ RESOLVIDO
// - exercicios-extras/exercicio-extra-03.js (ehPrimo, encontrarPrimos) ✅ RESOLVIDO
// - exercicios-extras/exercicio-extra-04.js (calcularEstatisticas) ✅ RESOLVIDO
// - exercicios-extras/exercicio-extra-05.js (validarSenha) ✅ RESOLVIDO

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