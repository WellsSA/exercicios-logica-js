// 📋 ATIVIDADE 3: ARRAYS E LOOPS - LISTA DE COMPRAS
// Objetivo: Manipular uma lista de compras, adicionar itens e destacar itens específicos

// Arrays globais para a atividade
let listaCompras = ['Arroz', 'Feijão', 'Carne', 'Leite', 'Pão'];
let itensCaros = ['Carne', 'Salmão', 'Queijo', 'Camarão', 'Picanha'];

/**
 * Função para mostrar a lista de compras com destaque para itens caros
 */
function mostrarListaCompras() {
    limparResultado('resultado3');
    
    // 🧠 SUA LÓGICA AQUI:
    // Use um loop for para percorrer listaCompras
    // Para cada item, verifique se está na lista de itensCaros
    // Use adicionarItemLista() com destacar=true para itens caros
    
    // Dicas:
    // - Use for (let i = 0; i < listaCompras.length; i++) para percorrer a lista
    // - Para cada item, use outro loop for para verificar se está em itensCaros
    // - Use adicionarItemLista('resultado3', item, ehCaro) onde ehCaro é true/false
    
    // Exemplo de estrutura:
    // for (let i = 0; i < listaCompras.length; i++) {
    //     let item = listaCompras[i];
    //     let ehCaro = false;
    //     
    //     // Verificar se o item é caro
    //     for (let j = 0; j < itensCaros.length; j++) {
    //         if (item === itensCaros[j]) {
    //             ehCaro = true;
    //             break;
    //         }
    //     }
    //     
    //     adicionarItemLista('resultado3', item, ehCaro);
    // }
    
    // ✅ SOLUÇÃO COMPLETA:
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

/**
 * Função para adicionar um novo item à lista de compras
 */
function adicionarNovoItem() {
    const novoItem = document.getElementById('novoItem').value.trim();
    
    if (novoItem === '') {
        mostrarErro('resultado3', 'Digite um item válido!');
        return;
    }
    
    // 🧠 SUA LÓGICA AQUI:
    // Adicione o novoItem ao array listaCompras
    // Dica: use o método push()
    
    // Exemplo:
    // listaCompras.push(novoItem);
    
    // ✅ SOLUÇÃO COMPLETA:
    listaCompras.push(novoItem);
    
    document.getElementById('novoItem').value = '';
    mostrarSucesso('resultado3', `Item "${novoItem}" adicionado à lista!`);
}

// ⚠️ NÃO MODIFIQUE O CÓDIGO ABAIXO - É PARA CONECTAR COM A INTERFACE
function destacarCaros() {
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

function adicionarItem() {
    adicionarNovoItem();
}

function atividade3() {
    mostrarListaCompras();
}