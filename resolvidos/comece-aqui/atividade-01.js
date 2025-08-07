// 📝 ATIVIDADE 1: VARIÁVEIS E CONDICIONAIS
// Objetivo: Criar um verificador de idade que mostra se a pessoa pode dirigir, votar ou beber

/**
 * Função para verificar o que uma pessoa pode fazer baseado na idade
 * @param {number} idade - A idade da pessoa
 */
function verificarIdade(idade) {
    // 🧠 SUA LÓGICA AQUI:
    // Use if, else if, else para verificar:
    // - Se idade >= 21: pode dirigir, votar E beber
    // - Se idade >= 18: pode dirigir e votar, mas não beber
    // - Se idade < 18: ainda não pode dirigir
    
    // Dicas:
    // - Use mostrarSucesso() para mensagens positivas
    // - Use mostrarInfo() para mensagens informativas
    // - Use mostrarErro() para mensagens de restrição
    
    // Exemplo de estrutura:
    // if (idade >= 21) {
    //     mostrarSucesso('resultado1', `Idade ${idade}: Pode dirigir, votar E beber! 🚗🗳️🍺`);
    // } else if (idade >= 18) {
    //     mostrarInfo('resultado1', `Idade ${idade}: Pode dirigir e votar, mas não beber. 🚗🗳️`);
    // } else {
    //     mostrarErro('resultado1', `Idade ${idade}: Ainda não pode dirigir. 👶`);
    // }
    
    // ✅ SOLUÇÃO COMPLETA:
    if (idade >= 21) {
        mostrarSucesso('resultado1', `Idade ${idade}: Pode dirigir, votar E beber! 🚗🗳️🍺`);
    } else if (idade >= 18) {
        mostrarInfo('resultado1', `Idade ${idade}: Pode dirigir e votar, mas não beber. 🚗🗳️`);
    } else {
        mostrarErro('resultado1', `Idade ${idade}: Ainda não pode dirigir. 👶`);
    }
}

// ⚠️ NÃO MODIFIQUE O CÓDIGO ABAIXO - É PARA CONECTAR COM A INTERFACE
function atividade1() {
    const idade = parseInt(document.getElementById('idade').value);
    
    if (isNaN(idade) || idade < 0) {
        mostrarErro('resultado1', 'Por favor, digite uma idade válida!');
        return;
    }
    
    verificarIdade(idade);
}