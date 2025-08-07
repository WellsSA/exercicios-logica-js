# 📝 Exercício Extra 2: Contador de Vogais

## 🎯 O que você vai aprender

Neste exercício você aprenderá sobre:
- **Strings**: Como trabalhar com textos
- **Loops com strings**: Como percorrer cada letra
- **Comparação de caracteres**: Como identificar letras específicas
- **Contadores**: Como contar ocorrências
- **Arrays de referência**: Como usar listas para comparação
- **Métodos de string**: Como manipular textos

## 🧠 Conceitos Fundamentais

### 1. Strings (Textos)

Uma **string** é uma sequência de caracteres (letras, números, símbolos):

```javascript
let texto = "Olá mundo!";
let frase = "JavaScript é incrível";
let palavra = "programação";
```

### 2. Acessando Caracteres de uma String

Cada caractere tem uma posição (índice):

```javascript
let palavra = "HELLO";
//             01234  (posições)

console.log(palavra[0]); // "H"
console.log(palavra[1]); // "E"
console.log(palavra[4]); // "O"
```

### 3. Tamanho de uma String

```javascript
let texto = "JavaScript";
console.log(texto.length); // 10

// Útil para loops:
for (let i = 0; i < texto.length; i++) {
    console.log(texto[i]);
}
```

### 4. Percorrendo uma String

```javascript
let palavra = "CASA";

for (let i = 0; i < palavra.length; i++) {
    let letra = palavra[i];
    console.log("Posição " + i + ": " + letra);
}

// Resultado:
// Posição 0: C
// Posição 1: A
// Posição 2: S
// Posição 3: A
```

### 5. Convertendo para Maiúscula/Minúscula

```javascript
let texto = "JavaScript";

console.log(texto.toLowerCase()); // "javascript"
console.log(texto.toUpperCase()); // "JAVASCRIPT"

// Útil para comparações:
let letra = "A";
if (letra.toLowerCase() === "a") {
    console.log("É a letra A!");
}
```

### 6. Arrays de Referência

Para verificar se um caractere está em um grupo:

```javascript
let vogais = ["a", "e", "i", "o", "u"];
let letra = "e";

// Verificando se a letra está no array:
if (vogais.includes(letra)) {
    console.log(letra + " é uma vogal!");
}
```

### 7. Contadores

```javascript
let contador = 0;

for (let i = 0; i < 5; i++) {
    contador++; // Aumenta o contador
}

console.log("Total: " + contador); // Total: 5
```

### 8. Método includes()

Verifica se um elemento existe em um array:

```javascript
let frutas = ["maçã", "banana", "laranja"];

console.log(frutas.includes("banana")); // true
console.log(frutas.includes("uva"));    // false
```

## 🎮 O Desafio

Você precisa criar uma função que:
1. Recebe um texto
2. Percorre cada letra do texto
3. Verifica se cada letra é uma vogal (a, e, i, o, u)
4. Conta quantas vogais encontrou
5. Mostra o resultado

## 💡 Dicas para Resolver

### Estrutura geral:
1. **Crie um contador**: `let contador = 0`
2. **Defina as vogais**: `let vogais = ["a", "e", "i", "o", "u"]`
3. **Percorra o texto**: `for (let i = 0; i < texto.length; i++)`
4. **Pegue cada letra**: `let letra = texto[i]`
5. **Converta para minúscula**: `letra = letra.toLowerCase()`
6. **Verifique se é vogal**: `if (vogais.includes(letra))`
7. **Conte se for vogal**: `contador++`

### Para verificar vogais:
```javascript
let vogais = ["a", "e", "i", "o", "u"];
let letra = texto[i].toLowerCase();

if (vogais.includes(letra)) {
    contador++;
}
```

### Tratando maiúsculas e minúsculas:
```javascript
// Sempre converta para minúscula antes de comparar
let letra = texto[i].toLowerCase();
```

## 🔍 Exemplo Prático

Para o texto "JavaScript":

```
Loop 0: letra = "J" → "j" → não é vogal
Loop 1: letra = "a" → "a" → É VOGAL! → contador = 1
Loop 2: letra = "v" → "v" → não é vogal
Loop 3: letra = "a" → "a" → É VOGAL! → contador = 2
Loop 4: letra = "S" → "s" → não é vogal
Loop 5: letra = "c" → "c" → não é vogal
Loop 6: letra = "r" → "r" → não é vogal
Loop 7: letra = "i" → "i" → É VOGAL! → contador = 3
Loop 8: letra = "p" → "p" → não é vogal
Loop 9: letra = "t" → "t" → não é vogal

Resultado: 3 vogais (a, a, i)
```

## 📊 Identificando Vogais

```
Letra | É Vogal? | Motivo
  a   |   SIM    | Está na lista de vogais
  b   |   NÃO    | Não está na lista
  e   |   SIM    | Está na lista de vogais
  f   |   NÃO    | Não está na lista
  i   |   SIM    | Está na lista de vogais
  j   |   NÃO    | Não está na lista
  o   |   SIM    | Está na lista de vogais
  u   |   SIM    | Está na lista de vogais
```

## 🎯 Casos Especiais

### Maiúsculas e Minúsculas:
```javascript
"A" → "a" → É vogal
"E" → "e" → É vogal
"Programming" → "p", "r", "o", "g", "r", "a", "m", "m", "i", "n", "g"
                     ↑           ↑              ↑
                   vogal       vogal          vogal
```

### Texto Vazio:
```javascript
"" → 0 vogais (nenhuma letra para verificar)
```

### Só Consoantes:
```javascript
"bcdfg" → 0 vogais
```

### Só Vogais:
```javascript
"aeiou" → 5 vogais
```

## 🔧 Métodos Úteis

```javascript
// Tamanho do texto
texto.length

// Converter para minúscula
texto.toLowerCase()

// Verificar se array contém elemento
array.includes(elemento)

// Acessar caractere por posição
texto[indice]
```

## 🚀 Próximos Passos

Depois de resolver este exercício, você entenderá:
- Como trabalhar com strings caractere por caractere
- Como usar arrays para comparações
- Como tratar diferenças entre maiúsculas e minúsculas
- Como contar ocorrências em textos
- Como usar o método includes()
- Como percorrer strings com loops

Manipulação de strings é essencial em programação! 📝