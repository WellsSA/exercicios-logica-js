# 📝 Atividade 2: Loops e Repetições

## 🎯 O que você vai aprender

Nesta atividade você aprenderá sobre:
- **Loops**: Como repetir ações automaticamente
- **Loop for**: A estrutura de repetição mais comum
- **Concatenação**: Como juntar textos
- **Incremento**: Como contar de forma automática

## 🧠 Conceitos Fundamentais

### 1. O que são Loops?

Um **loop** é uma forma de repetir uma ação várias vezes sem escrever o mesmo código repetidamente.

Imagine que você precisa escrever:
```
2 x 1 = 2
2 x 2 = 4
2 x 3 = 6
2 x 4 = 8
2 x 5 = 10
```

Em vez de escrever linha por linha, você pode usar um loop!

### 2. O Loop FOR

O loop `for` é perfeito quando você sabe quantas vezes quer repetir algo:

```javascript
for (let i = 1; i <= 5; i++) {
    console.log("Repetição número: " + i);
}
```

**Explicando cada parte:**
- `let i = 1` → Começa contando do 1
- `i <= 5` → Continua enquanto i for menor ou igual a 5
- `i++` → Aumenta i em 1 a cada repetição

### 3. Concatenação de Strings

**Concatenar** significa "juntar" textos:

```javascript
let numero = 2;
let multiplicador = 3;
let resultado = numero * multiplicador;

// Juntando tudo em uma frase:
let frase = numero + " x " + multiplicador + " = " + resultado;
// Resultado: "2 x 3 = 6"
```

### 4. Operadores Matemáticos

- `+` → Soma
- `-` → Subtração
- `*` → Multiplicação
- `/` → Divisão

### 5. Incremento (i++)

`i++` é uma forma rápida de escrever `i = i + 1`:

```javascript
let contador = 1;
console.log(contador); // 1
contador++;
console.log(contador); // 2
contador++;
console.log(contador); // 3
```

## 🎮 O Desafio

Você precisa criar uma função que:
1. Recebe um número
2. Gera a tabuada desse número (de 1 a 10)
3. Mostra cada linha da tabuada no formato: "2 x 1 = 2"

## 💡 Dicas para Resolver

1. **Use um loop for**: `for (let i = 1; i <= 10; i++)`
2. **Calcule o resultado**: `numero * i`
3. **Monte a frase**: Junte o número, o "x", o i, o "=" e o resultado
4. **Use a função pronta**: `adicionarLinha()` para mostrar cada linha

## 🔍 Exemplo Prático

Pense na tabuada como uma receita que você repete:

```
Para cada número de 1 até 10:
1. Multiplique o número da tabuada pelo contador
2. Monte a frase: "[número] x [contador] = [resultado]"
3. Mostre a frase
4. Vá para o próximo número
```

## 📊 Visualizando o Loop

```
Loop 1: i = 1 → 2 x 1 = 2
Loop 2: i = 2 → 2 x 2 = 4
Loop 3: i = 3 → 2 x 3 = 6
...
Loop 10: i = 10 → 2 x 10 = 20
```

## 🚀 Próximos Passos

Depois de resolver esta atividade, você entenderá:
- Como automatizar tarefas repetitivas
- Como usar contadores
- Como fazer cálculos em loops
- Como construir strings dinâmicas

Loops são fundamentais para qualquer programa! 🔄