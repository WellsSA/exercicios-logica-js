# 📝 Exercício Extra 5: Validador de Senhas

## 🎯 O que você vai aprender

Neste exercício você aprenderá sobre:
- **Validação de dados**: Como verificar se informações atendem critérios
- **Expressões regulares**: Como usar padrões para encontrar caracteres
- **Múltiplas condições**: Como combinar várias verificações
- **Segurança básica**: Como criar senhas mais seguras
- **Métodos de string**: Como analisar textos
- **Lógica booleana**: Como combinar condições com AND/OR

## 🧠 Conceitos Fundamentais

### 1. Critérios de uma Senha Segura

Uma senha segura geralmente deve ter:
- **Tamanho mínimo**: Pelo menos 8 caracteres
- **Letra maiúscula**: Pelo menos uma (A-Z)
- **Letra minúscula**: Pelo menos uma (a-z)
- **Número**: Pelo menos um (0-9)
- **Caractere especial**: Pelo menos um (!@#$%^&*)

### 2. Verificando Tamanho

```javascript
function temTamanhoMinimo(senha) {
    return senha.length >= 8;
}

// Exemplos:
temTamanhoMinimo("123");      // false (3 caracteres)
temTamanhoMinimo("12345678"); // true (8 caracteres)
```

### 3. Expressões Regulares (Regex)

Expressões regulares são padrões para encontrar caracteres:

```javascript
// Verificar se tem letra maiúscula
function temMaiuscula(senha) {
    return /[A-Z]/.test(senha);
}

// Verificar se tem letra minúscula
function temMinuscula(senha) {
    return /[a-z]/.test(senha);
}

// Verificar se tem número
function temNumero(senha) {
    return /[0-9]/.test(senha);
}

// Verificar se tem caractere especial
function temEspecial(senha) {
    return /[!@#$%^&*(),.?":{}|<>]/.test(senha);
}
```

### 4. Explicando as Expressões Regulares

```javascript
/[A-Z]/     // Qualquer letra de A até Z (maiúsculas)
/[a-z]/     // Qualquer letra de a até z (minúsculas)
/[0-9]/     // Qualquer dígito de 0 até 9
/[!@#$]/    // Qualquer um dos caracteres especiais listados

// O método .test() retorna true se encontrar o padrão
```

### 5. Método test()

```javascript
let regex = /[A-Z]/;
let senha = "MinhaSenh@123";

if (regex.test(senha)) {
    console.log("Tem maiúscula!");
} else {
    console.log("Não tem maiúscula!");
}
```

### 6. Combinando Múltiplas Condições

```javascript
function senhaValida(senha) {
    let tamanhoOk = senha.length >= 8;
    let temMaiuscula = /[A-Z]/.test(senha);
    let temMinuscula = /[a-z]/.test(senha);
    let temNumero = /[0-9]/.test(senha);
    let temEspecial = /[!@#$%^&*]/.test(senha);
    
    // Todas as condições devem ser verdadeiras
    return tamanhoOk && temMaiuscula && temMinuscula && temNumero && temEspecial;
}
```

### 7. Operador AND (&&)

```javascript
// Todas as condições devem ser true
true && true && true   // true
true && false && true  // false
false && true && true  // false

// Exemplo prático:
let idade = 25;
let temCarteira = true;
let temCarro = true;

if (idade >= 18 && temCarteira && temCarro) {
    console.log("Pode dirigir!");
}
```

### 8. Feedback Detalhado

```javascript
function validarSenhaDetalhada(senha) {
    let problemas = [];
    
    if (senha.length < 8) {
        problemas.push("Deve ter pelo menos 8 caracteres");
    }
    
    if (!/[A-Z]/.test(senha)) {
        problemas.push("Deve ter pelo menos uma letra maiúscula");
    }
    
    if (!/[a-z]/.test(senha)) {
        problemas.push("Deve ter pelo menos uma letra minúscula");
    }
    
    if (!/[0-9]/.test(senha)) {
        problemas.push("Deve ter pelo menos um número");
    }
    
    if (!/[!@#$%^&*]/.test(senha)) {
        problemas.push("Deve ter pelo menos um caractere especial");
    }
    
    return problemas;
}
```

## 🎮 O Desafio

Você precisa criar uma função que:
1. Recebe uma senha como texto
2. Verifica se atende a todos os critérios:
   - Pelo menos 8 caracteres
   - Pelo menos uma letra maiúscula
   - Pelo menos uma letra minúscula
   - Pelo menos um número
   - Pelo menos um caractere especial
3. Mostra se a senha é válida ou não
4. Se não for válida, explica quais critérios não foram atendidos

## 💡 Dicas para Resolver

### Estrutura geral:
1. **Verifique cada critério**: Use expressões regulares
2. **Combine as condições**: Use operador &&
3. **Dê feedback**: Explique o que está faltando
4. **Use as funções prontas**: Para mostrar sucesso ou erro

### Para verificar cada critério:
```javascript
let tamanhoOk = senha.length >= 8;
let temMaiuscula = /[A-Z]/.test(senha);
let temMinuscula = /[a-z]/.test(senha);
let temNumero = /[0-9]/.test(senha);
let temEspecial = /[!@#$%^&*(),.?":{}|<>]/.test(senha);
```

### Para combinar condições:
```javascript
if (tamanhoOk && temMaiuscula && temMinuscula && temNumero && temEspecial) {
    // Senha válida
} else {
    // Senha inválida - explicar o que falta
}
```

### Para dar feedback detalhado:
```javascript
let problemas = [];
if (!tamanhoOk) problemas.push("Mínimo 8 caracteres");
if (!temMaiuscula) problemas.push("Uma letra maiúscula");
// ... continue para os outros critérios
```

## 🔍 Exemplo Prático

Testando a senha "abc123":

```
Senha: "abc123"

✅ Tamanho: 6 caracteres → ❌ FALHA (precisa de 8+)
✅ Maiúscula: /[A-Z]/.test("abc123") → ❌ FALHA (não tem)
✅ Minúscula: /[a-z]/.test("abc123") → ✅ OK (tem 'a', 'b', 'c')
✅ Número: /[0-9]/.test("abc123") → ✅ OK (tem '1', '2', '3')
✅ Especial: /[!@#$%^&*]/.test("abc123") → ❌ FALHA (não tem)

Resultado: SENHA INVÁLIDA
Problemas:
- Deve ter pelo menos 8 caracteres
- Deve ter pelo menos uma letra maiúscula
- Deve ter pelo menos um caractere especial
```

Testando a senha "MinhaSenh@123":

```
Senha: "MinhaSenh@123"

✅ Tamanho: 13 caracteres → ✅ OK
✅ Maiúscula: /[A-Z]/.test("MinhaSenh@123") → ✅ OK (tem 'M', 'S')
✅ Minúscula: /[a-z]/.test("MinhaSenh@123") → ✅ OK (tem 'i', 'n', 'h', 'a', etc.)
✅ Número: /[0-9]/.test("MinhaSenh@123") → ✅ OK (tem '1', '2', '3')
✅ Especial: /[!@#$%^&*]/.test("MinhaSenh@123") → ✅ OK (tem '@')

Resultado: SENHA VÁLIDA! ✅
```

## 📊 Tabela de Caracteres

```
Tipo              | Exemplos           | Regex
------------------|--------------------|---------
Maiúsculas        | A, B, C, Z         | /[A-Z]/
Minúsculas        | a, b, c, z         | /[a-z]/
Números           | 0, 1, 2, 9         | /[0-9]/
Especiais         | !, @, #, $, %, &   | /[!@#$%^&*]/
```

## 🎯 Exemplos de Senhas

### Senhas INVÁLIDAS:
```
"123"           → Muito curta, sem letras, sem especiais
"password"      → Sem maiúscula, sem números, sem especiais
"PASSWORD123"   → Sem minúscula, sem especiais
"Password"      → Sem números, sem especiais
"Pass123"       → Muito curta, sem especiais
```

### Senhas VÁLIDAS:
```
"Password123!"  → ✅ Todos os critérios
"MinhaSenh@1"   → ✅ Todos os critérios
"Segura#2024"   → ✅ Todos os critérios
"MyPass$123"    → ✅ Todos os critérios
```

## ⚠️ Caracteres Especiais Aceitos

```
! @ # $ % ^ & * ( ) , . ? " : { } | < >
```

## 🔧 Métodos Úteis

```javascript
// Tamanho da string
string.length

// Testar padrão regex
regex.test(string)

// Operador lógico AND
condição1 && condição2

// Operador lógico NOT
!condição
```

## 🛡️ Por que Senhas Seguras?

- **Maiúsculas e minúsculas**: Aumentam as possibilidades
- **Números**: Adicionam mais caracteres possíveis
- **Caracteres especiais**: Tornam muito mais difícil de adivinhar
- **Tamanho**: Quanto maior, mais segura

**Exemplo de força:**
- "abc" → 3 caracteres, só minúsculas = 17.576 possibilidades
- "Abc1!" → 5 caracteres, tipos mistos = 916.132.832 possibilidades

## 🚀 Próximos Passos

Depois de resolver este exercício, você entenderá:
- Como validar dados de entrada
- Como usar expressões regulares básicas
- Como combinar múltiplas condições
- Como dar feedback detalhado ao usuário
- Como implementar regras de segurança
- Como trabalhar com padrões de texto

Validação é essencial em qualquer aplicação! 🔒