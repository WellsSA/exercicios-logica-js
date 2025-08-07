# 📝 Exercício Extra 1: Números Pares e Ímpares

## 🎯 O que você vai aprender

Neste exercício você aprenderá sobre:
- **Operador módulo (%)**: Como descobrir o resto de uma divisão
- **Números pares e ímpares**: Como identificá-los matematicamente
- **Arrays vazios**: Como criar e preencher listas
- **Loops com condicionais**: Como combinar repetição com decisões
- **Separação de dados**: Como organizar informações em categorias

## 🧠 Conceitos Fundamentais

### 1. Operador Módulo (%)

O operador `%` (módulo) retorna o **resto** de uma divisão:

```javascript
10 % 3 = 1  // 10 ÷ 3 = 3 com resto 1
15 % 4 = 3  // 15 ÷ 4 = 3 com resto 3
8 % 2 = 0   // 8 ÷ 2 = 4 com resto 0
9 % 2 = 1   // 9 ÷ 2 = 4 com resto 1
```

### 2. Identificando Pares e Ímpares

Um número é:
- **PAR** se o resto da divisão por 2 for 0
- **ÍMPAR** se o resto da divisão por 2 for 1

```javascript
function ehPar(numero) {
    return numero % 2 === 0;
}

function ehImpar(numero) {
    return numero % 2 === 1;
    // ou: return numero % 2 !== 0;
}

// Exemplos:
ehPar(4);   // true (4 % 2 = 0)
ehPar(7);   // false (7 % 2 = 1)
ehImpar(3); // true (3 % 2 = 1)
ehImpar(6); // false (6 % 2 = 0)
```

### 3. Arrays Vazios

Você pode criar arrays vazios e preenchê-los depois:

```javascript
let pares = [];   // Array vazio
let impares = []; // Array vazio

// Adicionando elementos:
pares.push(2);
pares.push(4);
// Agora pares = [2, 4]

impares.push(1);
impares.push(3);
// Agora impares = [1, 3]
```

### 4. Loop com Condicionais

Combinando loop `for` com `if`:

```javascript
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i + " é par");
    } else {
        console.log(i + " é ímpar");
    }
}
```

### 5. Separando Dados em Categorias

```javascript
let numeros = [1, 2, 3, 4, 5, 6];
let pares = [];
let impares = [];

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
        pares.push(numeros[i]);
    } else {
        impares.push(numeros[i]);
    }
}

// Resultado:
// pares = [2, 4, 6]
// impares = [1, 3, 5]
```

### 6. Convertendo Array para String

Para mostrar arrays de forma bonita:

```javascript
let numeros = [2, 4, 6, 8];
let texto = numeros.join(", ");
// texto = "2, 4, 6, 8"

// Ou criando uma frase:
let frase = "Números pares: " + numeros.join(", ");
// frase = "Números pares: 2, 4, 6, 8"
```

## 🎮 O Desafio

Você precisa criar uma função que:
1. Recebe um número limite
2. Gera todos os números de 1 até esse limite
3. Separa os números em duas listas: pares e ímpares
4. Mostra as duas listas organizadas

## 💡 Dicas para Resolver

### Estrutura geral:
1. **Crie arrays vazios**: `let pares = []` e `let impares = []`
2. **Use um loop**: `for (let i = 1; i <= limite; i++)`
3. **Teste cada número**: `if (i % 2 === 0)`
4. **Adicione na lista certa**: `pares.push(i)` ou `impares.push(i)`
5. **Mostre os resultados**: Use as funções prontas

### Para verificar par/ímpar:
```javascript
if (numero % 2 === 0) {
    // É par
} else {
    // É ímpar
}
```

### Para mostrar as listas:
```javascript
let textoP = pares.join(", ");
let textoI = impares.join(", ");
```

## 🔍 Exemplo Prático

Para limite = 8:

```
Loop 1: i = 1 → 1 % 2 = 1 → ímpar → impares = [1]
Loop 2: i = 2 → 2 % 2 = 0 → par → pares = [2]
Loop 3: i = 3 → 3 % 2 = 1 → ímpar → impares = [1, 3]
Loop 4: i = 4 → 4 % 2 = 0 → par → pares = [2, 4]
Loop 5: i = 5 → 5 % 2 = 1 → ímpar → impares = [1, 3, 5]
Loop 6: i = 6 → 6 % 2 = 0 → par → pares = [2, 4, 6]
Loop 7: i = 7 → 7 % 2 = 1 → ímpar → impares = [1, 3, 5, 7]
Loop 8: i = 8 → 8 % 2 = 0 → par → pares = [2, 4, 6, 8]

Resultado:
Pares: 2, 4, 6, 8
Ímpares: 1, 3, 5, 7
```

## 📊 Visualizando o Módulo

```
Número | Divisão por 2 | Resto | Tipo
   1   |   1 ÷ 2 = 0   |   1   | Ímpar
   2   |   2 ÷ 2 = 1   |   0   | Par
   3   |   3 ÷ 2 = 1   |   1   | Ímpar
   4   |   4 ÷ 2 = 2   |   0   | Par
   5   |   5 ÷ 2 = 2   |   1   | Ímpar
```

## 🎯 Padrão dos Números

- **Pares**: 2, 4, 6, 8, 10, 12... (sempre terminam em 0, 2, 4, 6, 8)
- **Ímpares**: 1, 3, 5, 7, 9, 11... (sempre terminam em 1, 3, 5, 7, 9)

## 🚀 Próximos Passos

Depois de resolver este exercício, você entenderá:
- Como usar o operador módulo para cálculos
- Como identificar padrões matemáticos
- Como separar dados em categorias
- Como trabalhar com arrays dinâmicos
- Como combinar loops com condicionais
- Como organizar e apresentar resultados

O operador módulo é muito útil em programação! 🔢