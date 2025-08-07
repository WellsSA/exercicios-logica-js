// 🔤 EXERCÍCIO EXTRA 2: CONTADOR DE VOGAIS
// Nível: FÁCIL
// Objetivo: Contar quantas vogais existem em uma palavra ou frase

/**
 * Função para contar vogais em um texto
 * @param {string} texto - O texto para analisar
 */
function contarVogais(texto) {
    let vogais = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
    let contador = 0;
    let vogaisEncontradas = [];
    
    // 🧠 SUA LÓGICA AQUI:
    // Use um loop for para percorrer cada letra do texto
    // Para cada letra, verifique se ela está no array de vogais
    // Se for uma vogal, incremente o contador e adicione à lista
    
    // Dicas:
    // - for (let i = 0; i < texto.length; i++) para percorrer o texto
    // - let letra = texto[i] para pegar cada letra
    // - Use outro loop for para verificar se a letra está em 'vogais'
    // - if (letra === vogais[j]) para comparar
    // - contador++ para incrementar
    // - vogaisEncontradas.push(letra) para adicionar à lista
    // - break para sair do loop interno quando encontrar
    
    // Exemplo de estrutura:
    // for (let i = 0; i < texto.length; i++) {
    //     let letra = texto[i];
    //     
    //     for (let j = 0; j < vogais.length; j++) {
    //         if (letra === vogais[j]) {
    //             contador++;
    //             vogaisEncontradas.push(letra);
    //             break;
    //         }
    //     }
    // }
    
    // ✅ SOLUÇÃO COMPLETA:
    for (let i = 0; i < texto.length; i++) {
        let letra = texto[i];
        
        for (let j = 0; j < vogais.length; j++) {
            if (letra === vogais[j]) {
                contador++;
                vogaisEncontradas.push(letra);
                break;
            }
        }
    }
    // Não modifique o código abaixo
    mostrarSucesso('resultado-ex2', 
        `Texto: "${texto}"<br>
         Vogais encontradas: ${vogaisEncontradas.join(', ')}<br>
         Total de vogais: ${contador}`);
}

// ⚠️ NÃO MODIFIQUE O CÓDIGO ABAIXO - É PARA CONECTAR COM A INTERFACE
function exercicio2() {
    const texto = document.getElementById('textoVogais').value.trim();
    
    if (texto === '') {
        mostrarErro('resultado-ex2', 'Digite algum texto!');
        return;
    }
    
    contarVogais(texto);
}