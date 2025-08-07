// 🔐 EXERCÍCIO EXTRA 5: VALIDADOR DE SENHA
// Nível: DIFÍCIL
// Objetivo: Criar um validador que verifica se uma senha atende aos critérios de segurança

/**
 * Função para validar uma senha
 * @param {string} senha - A senha a ser validada
 */
function validarSenha(senha) {
    // Objeto para armazenar quais critérios foram atendidos
    let criterios = {
        tamanho: false,
        maiuscula: false,
        minuscula: false,
        numero: false,
        especial: false
    };
    
    // 🧠 SUA LÓGICA AQUI:
    // 1. Verifique se a senha tem pelo menos 8 caracteres
    // 2. Percorra cada caractere da senha
    // 3. Para cada caractere, verifique:
    //    - Se é letra maiúscula (A-Z)
    //    - Se é letra minúscula (a-z)
    //    - Se é número (0-9)
    //    - Se é caractere especial (!@#$%^&*()_+-=[]{}|;:,.<>?)
    
    // Dicas:
    // - criterios.tamanho = senha.length >= 8;
    // - for (let i = 0; i < senha.length; i++) para percorrer
    // - let char = senha[i] para pegar cada caractere
    // - char >= 'A' && char <= 'Z' para maiúscula
    // - char >= 'a' && char <= 'z' para minúscula
    // - char >= '0' && char <= '9' para número
    // - '!@#$%^&*()_+-=[]{}|;:,.<>?'.includes(char) para especial
    
    // Exemplo de estrutura:
    // // Verificar tamanho
    // criterios.tamanho = senha.length >= 8;
    // 
    // // Verificar cada caractere
    // for (let i = 0; i < senha.length; i++) {
    //     let char = senha[i];
    //     
    //     if (char >= 'A' && char <= 'Z') {
    //         criterios.maiuscula = true;
    //     } else if (char >= 'a' && char <= 'z') {
    //         criterios.minuscula = true;
    //     } else if (char >= '0' && char <= '9') {
    //         criterios.numero = true;
    //     } else if ('!@#$%^&*()_+-=[]{}|;:,.<>?'.includes(char)) {
    //         criterios.especial = true;
    //     }
    // }
    
    // ✅ SOLUÇÃO COMPLETA:
    // Verificar tamanho
    criterios.tamanho = senha.length >= 8;
    
    // Verificar cada caractere
    for (let i = 0; i < senha.length; i++) {
        let char = senha[i];
        
        if (char >= 'A' && char <= 'Z') {
            criterios.maiuscula = true;
        } else if (char >= 'a' && char <= 'z') {
            criterios.minuscula = true;
        } else if (char >= '0' && char <= '9') {
            criterios.numero = true;
        } else if ('!@#$%^&*()_+-=[]{}|;:,.<>?'.includes(char)) {
            criterios.especial = true;
        }
    }
    // Não modifique o código abaixo - ele conta os critérios e mostra o resultado
    let atendidos = 0;
    let mensagens = [];
    
    if (criterios.tamanho) {
        atendidos++;
        mensagens.push('✅ Pelo menos 8 caracteres');
    } else {
        mensagens.push('❌ Precisa ter pelo menos 8 caracteres');
    }
    
    if (criterios.maiuscula) {
        atendidos++;
        mensagens.push('✅ Contém letra maiúscula');
    } else {
        mensagens.push('❌ Precisa ter pelo menos uma letra maiúscula');
    }
    
    if (criterios.minuscula) {
        atendidos++;
        mensagens.push('✅ Contém letra minúscula');
    } else {
        mensagens.push('❌ Precisa ter pelo menos uma letra minúscula');
    }
    
    if (criterios.numero) {
        atendidos++;
        mensagens.push('✅ Contém número');
    } else {
        mensagens.push('❌ Precisa ter pelo menos um número');
    }
    
    if (criterios.especial) {
        atendidos++;
        mensagens.push('✅ Contém caractere especial');
    } else {
        mensagens.push('❌ Precisa ter pelo menos um caractere especial (!@#$%^&*)');
    }
    
    let forca = atendidos === 5 ? '🔒 FORTE' : atendidos >= 3 ? '🔓 MÉDIA' : '⚠️ FRACA';
    let cor = atendidos === 5 ? 'sucesso' : atendidos >= 3 ? 'info' : 'erro';
    
    if (cor === 'sucesso') {
        mostrarSucesso('resultado-ex5', 
            `🔐 <strong>Força da senha: ${forca}</strong><br>
             Critérios atendidos (${atendidos}/5):<br>
             ${mensagens.join('<br>')}`);
    } else if (cor === 'info') {
        mostrarInfo('resultado-ex5', 
            `🔐 <strong>Força da senha: ${forca}</strong><br>
             Critérios atendidos (${atendidos}/5):<br>
             ${mensagens.join('<br>')}`);
    } else {
        mostrarErro('resultado-ex5', 
            `🔐 <strong>Força da senha: ${forca}</strong><br>
             Critérios atendidos (${atendidos}/5):<br>
             ${mensagens.join('<br>')}`);
    }
}

// ⚠️ NÃO MODIFIQUE O CÓDIGO ABAIXO - É PARA CONECTAR COM A INTERFACE
function exercicio5() {
    const senha = document.getElementById('senha').value;
    
    if (senha === '') {
        mostrarErro('resultado-ex5', 'Digite uma senha!');
        return;
    }
    
    validarSenha(senha);
}