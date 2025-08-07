# 📝 Atividade 4: Funções e Calculadora

## 🎯 O que você vai aprender

Nesta atividade você aprenderá sobre:
- **Funções**: Como criar blocos de código reutilizáveis
- **Parâmetros**: Como passar informações para funções
- **Return**: Como funções devolvem resultados
- **Operações matemáticas**: Como fazer cálculos
- **Tratamento de erros**: Como lidar com situações especiais

## 🧠 Conceitos Fundamentais

### 1. O que são Funções?

Uma **função** é como uma máquina que:
- Recebe ingredientes (parâmetros)
- Processa esses ingredientes
- Devolve um resultado

```javascript
function somar(a, b) {
    let resultado = a + b;
    return resultado;
}

// Usando a função:
let soma = somar(5, 3); // soma = 8
```

### 2. Parâmetros e Argumentos

**Parâmetros** são as "variáveis" que a função espera receber:

```javascript
function cumprimentar(nome, idade) {
    // nome e idade são parâmetros
    return "Olá " + nome + ", você tem " + idade + " anos";
}

// Chamando a função com argumentos:
cumprimentar("João", 25); // "João" e 25 são argumentos
```

### 3. Return (Retorno)

O `return` é como a função "entrega" o resultado:

```javascript
function multiplicar(x, y) {
    return x * y; // Devolve o resultado da multiplicação
}

let resultado = multiplicar(4, 5); // resultado = 20
```

### 4. Operações Matemáticas Básicas

```javascript
// Soma
function somar(a, b) {
    return a + b;
}

// Subtração
function subtrair(a, b) {
    return a - b;
}

// Multiplicação
function multiplicar(a, b) {
    return a * b;
}

// Divisão
function dividir(a, b) {
    return a / b;
}
```

### 5. Tratamento de Erros

Algumas operações podem dar problema. Por exemplo, dividir por zero:

```javascript
function dividir(a, b) {
    if (b === 0) {
        return "Erro: Não é possível dividir por zero!";
    }
    return a / b;
}
```

### 6. Switch Case

Quando você tem várias opções, pode usar `switch`:

```javascript
function calcular(operacao, a, b) {
    switch (operacao) {
        case "+":
            return somar(a, b);
        case "-":
            return subtrair(a, b);
        case "*":
            return multiplicar(a, b);
        case "/":
            return dividir(a, b);
        default:
            return "Operação inválida";
    }
}
```

## 🎮 O Desafio

Você precisa criar uma calculadora com:

### Funções Básicas:
1. **somar(a, b)** → Retorna a + b
2. **subtrair(a, b)** → Retorna a - b
3. **multiplicar(a, b)** → Retorna a * b
4. **dividir(a, b)** → Retorna a / b (cuidado com divisão por zero!)

### Função Principal:
5. **calcular(operacao, num1, num2)** → Usa as funções acima baseado na operação escolhida

## 💡 Dicas para Resolver

### Para as funções básicas:
1. **Receba dois parâmetros**: `a` e `b`
2. **Faça a operação**: Use +, -, *, /
3. **Retorne o resultado**: Use `return`

### Para a função dividir:
1. **Verifique se b é zero**: `if (b === 0)`
2. **Se for zero**: Retorne uma mensagem de erro
3. **Se não for**: Retorne a divisão normal

### Para a função calcular:
1. **Use switch**: Para escolher qual operação fazer
2. **Chame a função certa**: Baseado no parâmetro `operacao`
3. **Retorne o resultado**: Da função escolhida

## 🔍 Exemplo Prático

Pense na calculadora como um conjunto de ferramentas:

```
Usuário escolhe: "+" com números 10 e 5
↓
Função calcular recebe: ("+", 10, 5)
↓
Switch identifica: caso "+"
↓
Chama função: somar(10, 5)
↓
Função somar retorna: 15
↓
Resultado final: 15
```

## ⚠️ Casos Especiais

### Divisão por Zero:
```javascript
dividir(10, 0) → "Erro: Não é possível dividir por zero!"
dividir(10, 2) → 5
```

### Operação Inválida:
```javascript
calcular("@", 5, 3) → "Operação inválida"
calcular("+", 5, 3) → 8
```

## 🚀 Próximos Passos

Depois de resolver esta atividade, você entenderá:
- Como criar e usar funções
- Como passar dados entre funções
- Como retornar resultados
- Como tratar erros básicos
- Como organizar código em blocos reutilizáveis
- Como usar switch para múltiplas condições

Funções são a base da programação modular! 🔧