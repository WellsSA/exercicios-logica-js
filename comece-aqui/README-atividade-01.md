# 📝 Atividade 1: Variáveis e Condicionais

## 🎯 O que você vai aprender

Nesta atividade você aprenderá os conceitos mais básicos da programação:
- **Variáveis**: Como guardar informações
- **Condicionais**: Como tomar decisões no código
- **Comparações**: Como comparar valores

## 🧠 Conceitos Fundamentais

### 1. Variáveis

Uma **variável** é como uma caixinha onde você guarda informações. Em JavaScript:

```javascript
let idade = 25;        // Guarda o número 25
let nome = "João";     // Guarda o texto "João"
let temCarteira = true; // Guarda verdadeiro ou falso
```

### 2. Condicionais (if/else)

As **condicionais** permitem que o programa tome decisões. É como perguntar:
"Se isso for verdade, faça isso. Senão, faça aquilo."

```javascript
if (idade >= 18) {
    // Se a idade for 18 ou mais
    console.log("Pode votar!");
} else {
    // Senão (se for menor que 18)
    console.log("Não pode votar ainda.");
}
```

### 3. Operadores de Comparação

- `>=` significa "maior ou igual"
- `<=` significa "menor ou igual"
- `>` significa "maior que"
- `<` significa "menor que"
- `===` significa "igual a"
- `!==` significa "diferente de"

### 4. Múltiplas Condições (else if)

Quando você tem várias possibilidades:

```javascript
if (idade >= 21) {
    console.log("Pode dirigir, votar E beber!");
} else if (idade >= 18) {
    console.log("Pode dirigir e votar, mas não beber.");
} else {
    console.log("Ainda não pode dirigir.");
}
```

## 🎮 O Desafio

Você precisa criar uma função que:
1. Recebe a idade de uma pessoa
2. Verifica o que ela pode fazer baseado na idade:
   - **21 anos ou mais**: Pode dirigir, votar E beber
   - **18 a 20 anos**: Pode dirigir e votar, mas não beber
   - **Menos de 18**: Ainda não pode dirigir

## 💡 Dicas para Resolver

1. **Comece pela condição mais restritiva**: Verifique primeiro se `idade >= 21`
2. **Use else if**: Para verificar a segunda condição `idade >= 18`
3. **Use else**: Para o caso restante (menor que 18)
4. **Use as funções prontas**: `mostrarSucesso()`, `mostrarInfo()`, `mostrarErro()`

## 🔍 Exemplo Prático

Pense assim: você está na porta de uma festa e precisa verificar a idade:

```
Se a pessoa tem 21+ anos → Pode entrar e beber
Senão, se tem 18+ anos → Pode entrar mas não beber
Senão → Não pode entrar
```

## 🚀 Próximos Passos

Depois de resolver esta atividade, você entenderá:
- Como guardar informações em variáveis
- Como fazer o programa tomar decisões
- Como usar comparações
- Como estruturar condições múltiplas

Estes conceitos são a base de toda programação! 🎉