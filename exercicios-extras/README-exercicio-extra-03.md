# 📝 Exercício Extra 3: Números Primos

## 🎯 O que você vai aprender

Neste exercício você aprenderá sobre:
- **Números primos**: O que são e como identificá-los
- **Algoritmos de verificação**: Como criar lógica para testar condições
- **Loops aninhados**: Como usar um loop dentro de outro
- **Otimização**: Como tornar algoritmos mais eficientes
- **Funções auxiliares**: Como dividir problemas em partes menores
- **Matemática na programação**: Como aplicar conceitos matemáticos

## 🧠 Conceitos Fundamentais

### 1. O que são Números Primos?

Um **número primo** é um número maior que 1 que só pode ser dividido por 1 e por ele mesmo, sem deixar resto.

**Exemplos de números primos:**
- 2 (só divide por 1 e 2)
- 3 (só divide por 1 e 3)
- 5 (só divide por 1 e 5)
- 7 (só divide por 1 e 7)
- 11 (só divide por 1 e 11)

**Exemplos de números NÃO primos:**
- 4 (divide por 1, 2 e 4)
- 6 (divide por 1, 2, 3 e 6)
- 8 (divide por 1, 2, 4 e 8)
- 9 (divide por 1, 3 e 9)

### 2. Algoritmo Básico para Verificar Primos

Para verificar se um número é primo:

```javascript
function ehPrimo(numero) {
    // Números menores que 2 não são primos
    if (numero < 2) {
        return false;
    }
    
    // Testa divisão por todos os números de 2 até numero-1
    for (let i = 2; i < numero; i++) {
        if (numero % i === 0) {
            // Se encontrou um divisor, não é primo
            return false;
        }
    }
    
    // Se não encontrou nenhum divisor, é primo
    return true;
}
```

### 3. Algoritmo Otimizado

Você só precisa testar até a raiz quadrada do número:

```javascript
function ehPrimoOtimizado(numero) {
    if (numero < 2) return false;
    if (numero === 2) return true;
    if (numero % 2 === 0) return false;
    
    // Só testa números ímpares até a raiz quadrada
    for (let i = 3; i <= Math.sqrt(numero); i += 2) {
        if (numero % i === 0) {
            return false;
        }
    }
    
    return true;
}
```

### 4. Raiz Quadrada

```javascript
Math.sqrt(9);  // 3
Math.sqrt(16); // 4
Math.sqrt(25); // 5

// Por que só até a raiz quadrada?
// Se 12 = 3 × 4, então um dos fatores (3) é ≤ √12
// Não precisa testar além da raiz quadrada
```

### 5. Encontrando Primos em um Intervalo

```javascript
function encontrarPrimos(inicio, fim) {
    let primos = [];
    
    for (let numero = inicio; numero <= fim; numero++) {
        if (ehPrimo(numero)) {
            primos.push(numero);
        }
    }
    
    return primos;
}
```

### 6. Casos Especiais

```javascript
// Números especiais:
1 → NÃO é primo (por definição)
2 → É primo (único número par primo)
3 → É primo
4 → NÃO é primo (4 = 2 × 2)
```

## 🎮 O Desafio

Você precisa criar duas funções:

### Função 1: ehPrimo(numero)
- Recebe um número
- Retorna `true` se for primo, `false` se não for
- Deve verificar todos os possíveis divisores

### Função 2: encontrarPrimos(inicio, fim)
- Recebe dois números (início e fim do intervalo)
- Usa a função `ehPrimo` para testar cada número
- Retorna uma lista com todos os primos encontrados

## 💡 Dicas para Resolver

### Para a função ehPrimo:
1. **Trate casos especiais**: `if (numero < 2) return false`
2. **Use um loop**: `for (let i = 2; i < numero; i++)`
3. **Teste divisibilidade**: `if (numero % i === 0)`
4. **Se encontrar divisor**: `return false`
5. **Se não encontrar nenhum**: `return true`

### Para a função encontrarPrimos:
1. **Crie array vazio**: `let primos = []`
2. **Loop no intervalo**: `for (let num = inicio; num <= fim; num++)`
3. **Teste cada número**: `if (ehPrimo(num))`
4. **Adicione se for primo**: `primos.push(num)`
5. **Retorne a lista**: `return primos`

## 🔍 Exemplo Prático

Verificando se 7 é primo:

```
ehPrimo(7):

1. numero = 7, é >= 2? SIM, continua
2. Loop: i = 2
   - 7 % 2 = 1 (não é 0, continua)
3. Loop: i = 3
   - 7 % 3 = 1 (não é 0, continua)
4. Loop: i = 4
   - 7 % 4 = 3 (não é 0, continua)
5. Loop: i = 5
   - 7 % 5 = 2 (não é 0, continua)
6. Loop: i = 6
   - 7 % 6 = 1 (não é 0, continua)
7. Loop termina (i = 7, não é < 7)
8. Não encontrou divisores → return true

Resultado: 7 É PRIMO! ✅
```

Verificando se 8 é primo:

```
ehPrimo(8):

1. numero = 8, é >= 2? SIM, continua
2. Loop: i = 2
   - 8 % 2 = 0 (É ZERO!)
   - Encontrou divisor → return false

Resultado: 8 NÃO É PRIMO! ❌
```

## 📊 Tabela de Verificação

```
Número | Divisores      | É Primo?
   2   | 1, 2           | SIM
   3   | 1, 3           | SIM
   4   | 1, 2, 4        | NÃO
   5   | 1, 5           | SIM
   6   | 1, 2, 3, 6     | NÃO
   7   | 1, 7           | SIM
   8   | 1, 2, 4, 8     | NÃO
   9   | 1, 3, 9        | NÃO
   10  | 1, 2, 5, 10    | NÃO
   11  | 1, 11          | SIM
```

## 🎯 Encontrando Primos no Intervalo

Para encontrar primos de 10 a 20:

```
encontrarPrimos(10, 20):

Testa 10: ehPrimo(10) → false (10 % 2 = 0)
Testa 11: ehPrimo(11) → true → adiciona na lista
Testa 12: ehPrimo(12) → false (12 % 2 = 0)
Testa 13: ehPrimo(13) → true → adiciona na lista
Testa 14: ehPrimo(14) → false (14 % 2 = 0)
Testa 15: ehPrimo(15) → false (15 % 3 = 0)
Testa 16: ehPrimo(16) → false (16 % 2 = 0)
Testa 17: ehPrimo(17) → true → adiciona na lista
Testa 18: ehPrimo(18) → false (18 % 2 = 0)
Testa 19: ehPrimo(19) → true → adiciona na lista
Testa 20: ehPrimo(20) → false (20 % 2 = 0)

Resultado: [11, 13, 17, 19]
```

## ⚡ Otimizações Possíveis

### 1. Parar na Raiz Quadrada:
```javascript
for (let i = 2; i <= Math.sqrt(numero); i++)
```

### 2. Pular Números Pares:
```javascript
if (numero % 2 === 0) return false;
for (let i = 3; i <= Math.sqrt(numero); i += 2)
```

### 3. Casos Especiais:
```javascript
if (numero === 2) return true;
if (numero < 2 || numero % 2 === 0) return false;
```

## 🚀 Próximos Passos

Depois de resolver este exercício, você entenderá:
- Como implementar algoritmos matemáticos
- Como otimizar loops para melhor performance
- Como dividir problemas complexos em funções menores
- Como usar funções auxiliares
- Como trabalhar com conceitos matemáticos na programação
- Como testar condições de forma sistemática

Números primos são fundamentais em criptografia! 🔐