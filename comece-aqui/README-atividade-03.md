# 📝 Atividade 3: Arrays e Manipulação de Listas

## 🎯 O que você vai aprender

Nesta atividade você aprenderá sobre:
- **Arrays**: Como trabalhar com listas de dados
- **Objetos**: Como organizar informações relacionadas
- **Loops com arrays**: Como percorrer listas
- **Manipulação de dados**: Como adicionar e processar informações

## 🧠 Conceitos Fundamentais

### 1. O que são Arrays?

Um **array** é como uma lista onde você pode guardar vários itens:

```javascript
let frutas = ["maçã", "banana", "laranja"];
let numeros = [1, 2, 3, 4, 5];
let idades = [25, 30, 18, 45];
```

### 2. O que são Objetos?

Um **objeto** é como uma ficha com várias informações sobre uma coisa:

```javascript
let produto = {
    nome: "Notebook",
    preco: 2500,
    categoria: "Eletrônicos"
};
```

**Acessando informações do objeto:**
```javascript
console.log(produto.nome);  // "Notebook"
console.log(produto.preco); // 2500
```

### 3. Array de Objetos

Você pode ter uma lista de objetos (como uma planilha):

```javascript
let produtos = [
    { nome: "Notebook", preco: 2500 },
    { nome: "Mouse", preco: 50 },
    { nome: "Teclado", preco: 150 }
];
```

### 4. Percorrendo Arrays com FOR

Para ver cada item de uma lista:

```javascript
let lista = ["item1", "item2", "item3"];

for (let i = 0; i < lista.length; i++) {
    console.log(lista[i]);
}
```

**Explicando:**
- `i = 0` → Arrays começam na posição 0
- `i < lista.length` → Vai até o final da lista
- `lista[i]` → Pega o item na posição i

### 5. Adicionando Itens ao Array

Para adicionar um novo item no final da lista:

```javascript
let lista = ["item1", "item2"];
lista.push("item3");
// Agora lista = ["item1", "item2", "item3"]
```

### 6. Condicionais com Objetos

Você pode fazer comparações com propriedades dos objetos:

```javascript
if (produto.preco > 100) {
    console.log("Produto caro!");
} else {
    console.log("Produto barato!");
}
```

## 🎮 O Desafio

Você precisa criar duas funções:

### Função 1: Mostrar Lista de Compras
1. Percorrer todos os itens da lista
2. Para cada item, verificar se o preço é maior que R$ 100
3. Se for caro (> R$ 100), destacar em vermelho
4. Se for barato (≤ R$ 100), mostrar normal

### Função 2: Adicionar Novo Item
1. Pegar o nome e preço digitados pelo usuário
2. Criar um novo objeto com essas informações
3. Adicionar o objeto na lista
4. Atualizar a exibição

## 💡 Dicas para Resolver

### Para mostrar a lista:
1. **Use um loop for**: `for (let i = 0; i < listaCompras.length; i++)`
2. **Acesse cada item**: `listaCompras[i]`
3. **Verifique o preço**: `if (item.preco > 100)`
4. **Use as funções prontas**: `adicionarItemCaro()` ou `adicionarItemNormal()`

### Para adicionar item:
1. **Pegue os valores**: Use as variáveis `nomeItem` e `precoItem`
2. **Crie o objeto**: `{ nome: nomeItem, preco: precoItem }`
3. **Adicione na lista**: `listaCompras.push(novoItem)`
4. **Atualize a tela**: Chame `mostrarListaCompras()`

## 🔍 Exemplo Prático

Imagine uma lista de compras real:

```
Item 1: Pão (R$ 5) → Barato, mostrar normal
Item 2: Notebook (R$ 2500) → Caro, destacar em vermelho
Item 3: Leite (R$ 4) → Barato, mostrar normal
```

## 📊 Estrutura dos Dados

```javascript
// Cada item da lista é um objeto assim:
{
    nome: "Nome do produto",
    preco: 99.99
}

// A lista completa é um array de objetos:
[
    { nome: "Produto 1", preco: 50 },
    { nome: "Produto 2", preco: 150 },
    { nome: "Produto 3", preco: 25 }
]
```

## 🚀 Próximos Passos

Depois de resolver esta atividade, você entenderá:
- Como trabalhar com listas de dados
- Como organizar informações em objetos
- Como percorrer e processar arrays
- Como adicionar dados dinamicamente
- Como aplicar condições em estruturas de dados

Arrays e objetos são a base de qualquer aplicação! 📋