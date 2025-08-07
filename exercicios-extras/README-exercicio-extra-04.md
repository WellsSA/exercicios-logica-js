# 📝 Exercício Extra 4: Estatísticas Básicas

## 🎯 O que você vai aprender

Neste exercício você aprenderá sobre:
- **Cálculos estatísticos**: Soma, média, maior e menor valor
- **Acumuladores**: Como somar valores em loops
- **Comparações em arrays**: Como encontrar valores extremos
- **Divisão e precisão**: Como calcular médias
- **Inicialização de variáveis**: Como começar comparações
- **Análise de dados**: Como extrair informações de listas

## 🧠 Conceitos Fundamentais

### 1. Soma de Elementos

Para somar todos os números de um array:

```javascript
function calcularSoma(numeros) {
    let soma = 0; // Acumulador começa em 0
    
    for (let i = 0; i < numeros.length; i++) {
        soma = soma + numeros[i];
        // ou: soma += numeros[i];
    }
    
    return soma;
}

// Exemplo:
let lista = [10, 20, 30];
calcularSoma(lista); // 60
```

### 2. Média Aritmética

A média é a soma dividida pela quantidade:

```javascript
function calcularMedia(numeros) {
    let soma = calcularSoma(numeros);
    let quantidade = numeros.length;
    let media = soma / quantidade;
    
    return media;
}

// Exemplo:
let notas = [8, 7, 9, 6];
// Soma = 30, Quantidade = 4
// Média = 30 / 4 = 7.5
```

### 3. Encontrando o Maior Valor

```javascript
function encontrarMaior(numeros) {
    let maior = numeros[0]; // Começa com o primeiro
    
    for (let i = 1; i < numeros.length; i++) {
        if (numeros[i] > maior) {
            maior = numeros[i];
        }
    }
    
    return maior;
}

// Exemplo:
let valores = [15, 3, 28, 7, 12];
// Compara: 15 vs 3 (15 maior)
// Compara: 15 vs 28 (28 maior)
// Compara: 28 vs 7 (28 maior)
// Compara: 28 vs 12 (28 maior)
// Resultado: 28
```

### 4. Encontrando o Menor Valor

```javascript
function encontrarMenor(numeros) {
    let menor = numeros[0]; // Começa com o primeiro
    
    for (let i = 1; i < numeros.length; i++) {
        if (numeros[i] < menor) {
            menor = numeros[i];
        }
    }
    
    return menor;
}

// Exemplo:
let valores = [15, 3, 28, 7, 12];
// Compara: 15 vs 3 (3 menor)
// Compara: 3 vs 28 (3 menor)
// Compara: 3 vs 7 (3 menor)
// Compara: 3 vs 12 (3 menor)
// Resultado: 3
```

### 5. Operador de Atribuição Composta

```javascript
// Estas duas linhas fazem a mesma coisa:
soma = soma + numero;
soma += numero;

// Outros operadores:
contador += 1;  // mesmo que: contador = contador + 1;
valor -= 5;     // mesmo que: valor = valor - 5;
preco *= 2;     // mesmo que: preco = preco * 2;
```

### 6. Inicialização Correta

**Para soma e média:**
```javascript
let soma = 0; // Começa em 0 para somar
```

**Para maior e menor:**
```javascript
let maior = numeros[0]; // Começa com o primeiro elemento
let menor = numeros[0]; // Começa com o primeiro elemento

// NUNCA faça isso:
let maior = 0; // ❌ E se todos os números forem negativos?
let menor = 999; // ❌ E se houver números maiores que 999?
```

### 7. Verificação de Array Vazio

```javascript
function calcularEstatisticas(numeros) {
    if (numeros.length === 0) {
        return "Array vazio!";
    }
    
    // Resto do código...
}
```

## 🎮 O Desafio

Você precisa criar uma função que:
1. Recebe um array de números
2. Calcula a soma de todos os números
3. Calcula a média (soma ÷ quantidade)
4. Encontra o maior valor
5. Encontra o menor valor
6. Mostra todos os resultados organizados

## 💡 Dicas para Resolver

### Estrutura geral:
1. **Verifique se array não está vazio**: `if (numeros.length === 0)`
2. **Calcule a soma**: Use um acumulador e loop
3. **Calcule a média**: `soma / numeros.length`
4. **Encontre o maior**: Compare cada elemento
5. **Encontre o menor**: Compare cada elemento
6. **Mostre os resultados**: Use as funções prontas

### Para calcular soma:
```javascript
let soma = 0;
for (let i = 0; i < numeros.length; i++) {
    soma += numeros[i];
}
```

### Para encontrar maior:
```javascript
let maior = numeros[0];
for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > maior) {
        maior = numeros[i];
    }
}
```

### Para encontrar menor:
```javascript
let menor = numeros[0];
for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] < menor) {
        menor = numeros[i];
    }
}
```

## 🔍 Exemplo Prático

Para o array [8, 3, 15, 7, 12]:

### Calculando Soma:
```
Loop 0: soma = 0 + 8 = 8
Loop 1: soma = 8 + 3 = 11
Loop 2: soma = 11 + 15 = 26
Loop 3: soma = 26 + 7 = 33
Loop 4: soma = 33 + 12 = 45

Soma final: 45
```

### Calculando Média:
```
Média = soma / quantidade
Média = 45 / 5 = 9
```

### Encontrando Maior:
```
Inicia: maior = 8 (primeiro elemento)
Loop 1: 3 > 8? NÃO → maior continua 8
Loop 2: 15 > 8? SIM → maior = 15
Loop 3: 7 > 15? NÃO → maior continua 15
Loop 4: 12 > 15? NÃO → maior continua 15

Maior: 15
```

### Encontrando Menor:
```
Inicia: menor = 8 (primeiro elemento)
Loop 1: 3 < 8? SIM → menor = 3
Loop 2: 15 < 3? NÃO → menor continua 3
Loop 3: 7 < 3? NÃO → menor continua 3
Loop 4: 12 < 3? NÃO → menor continua 3

Menor: 3
```

## 📊 Resumo dos Resultados

```
Array: [8, 3, 15, 7, 12]

Soma: 45
Média: 9
Maior: 15
Menor: 3
```

## 🎯 Casos Especiais

### Array com um elemento:
```javascript
[42] → Soma: 42, Média: 42, Maior: 42, Menor: 42
```

### Array com números negativos:
```javascript
[-5, -2, -8] → Soma: -15, Média: -5, Maior: -2, Menor: -8
```

### Array com números decimais:
```javascript
[2.5, 3.7, 1.2] → Soma: 7.4, Média: 2.47, Maior: 3.7, Menor: 1.2
```

### Array vazio:
```javascript
[] → "Não é possível calcular estatísticas de um array vazio"
```

## 🔧 Funções Úteis

```javascript
// Tamanho do array
array.length

// Acessar elemento por índice
array[indice]

// Operadores de comparação
> (maior que)
< (menor que)

// Operadores de atribuição
+= (somar e atribuir)
```

## 📈 Aplicações Práticas

Essas estatísticas são usadas em:
- **Notas de alunos**: Média da turma, maior e menor nota
- **Vendas**: Total de vendas, média mensal, melhor e pior mês
- **Temperaturas**: Temperatura média, máxima e mínima
- **Idades**: Idade média de um grupo, pessoa mais nova e mais velha

## 🚀 Próximos Passos

Depois de resolver este exercício, você entenderá:
- Como fazer cálculos estatísticos básicos
- Como usar acumuladores em loops
- Como encontrar valores extremos em arrays
- Como inicializar variáveis corretamente
- Como tratar casos especiais
- Como organizar e apresentar dados calculados

Estatísticas são fundamentais para análise de dados! 📊