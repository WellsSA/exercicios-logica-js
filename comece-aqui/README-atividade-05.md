# 📝 Atividade 5: Jogo de Adivinhação

## 🎯 O que você vai aprender

Nesta atividade você aprenderá sobre:
- **Números aleatórios**: Como gerar valores imprevisíveis
- **Variáveis globais**: Como compartilhar dados entre funções
- **Estado do programa**: Como controlar o que está acontecendo
- **Lógica de comparação**: Como comparar valores
- **Feedback ao usuário**: Como dar dicas e respostas

## 🧠 Conceitos Fundamentais

### 1. Números Aleatórios

Para gerar números aleatórios em JavaScript:

```javascript
// Número aleatório entre 0 e 1 (com decimais)
Math.random(); // Exemplo: 0.7834592

// Número inteiro entre 1 e 100
Math.floor(Math.random() * 100) + 1;
```

**Explicando a fórmula:**
- `Math.random()` → Gera 0.0 a 0.999...
- `* 100` → Multiplica por 100 (0.0 a 99.999...)
- `Math.floor()` → Remove decimais (0 a 99)
- `+ 1` → Soma 1 (1 a 100)

### 2. Variáveis Globais

**Variáveis globais** são como "quadros" que todas as funções podem ver:

```javascript
// Variáveis globais (fora de qualquer função)
let pontuacao = 0;
let jogoAtivo = false;
let numeroSecreto = 0;

function iniciarJogo() {
    // Pode usar e modificar as variáveis globais
    jogoAtivo = true;
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
}

function verificarPalpite() {
    // Também pode usar as mesmas variáveis
    if (jogoAtivo) {
        // fazer algo...
    }
}
```

### 3. Estado do Programa

O **estado** é "como o programa está agora":

```javascript
let jogoAtivo = false; // Estado: jogo parado
let tentativas = 0;    // Estado: nenhuma tentativa feita

// Mudando o estado:
jogoAtivo = true;      // Agora: jogo rodando
tentativas = 1;        // Agora: uma tentativa feita
```

### 4. Comparações e Feedback

Comparar o palpite com o número secreto:

```javascript
function verificarPalpite(palpite) {
    if (palpite === numeroSecreto) {
        return "Acertou!";
    } else if (palpite < numeroSecreto) {
        return "Muito baixo! Tente um número maior.";
    } else {
        return "Muito alto! Tente um número menor.";
    }
}
```

### 5. Contadores

Para contar tentativas:

```javascript
let tentativas = 0;

function fazerTentativa() {
    tentativas++; // Aumenta em 1
    console.log("Tentativa número: " + tentativas);
}
```

### 6. Condições de Parada

Quando o jogo deve parar:

```javascript
if (acertou || tentativas >= 10) {
    jogoAtivo = false; // Para o jogo
    // Mostrar resultado final
}
```

## 🎮 O Desafio

Você precisa criar um jogo onde:

### Função 1: Iniciar Jogo
1. Gerar um número secreto aleatório (1 a 100)
2. Resetar o contador de tentativas
3. Ativar o jogo
4. Mostrar mensagem de início

### Função 2: Verificar Palpite
1. Verificar se o jogo está ativo
2. Contar a tentativa
3. Comparar palpite com número secreto
4. Dar feedback (maior, menor, ou acertou)
5. Verificar se deve parar o jogo

## 💡 Dicas para Resolver

### Para iniciar o jogo:
1. **Gere número aleatório**: `Math.floor(Math.random() * 100) + 1`
2. **Reset variáveis**: `tentativas = 0`, `jogoAtivo = true`
3. **Use função pronta**: `mostrarInfo()` para mensagem de início

### Para verificar palpite:
1. **Verifique se jogo está ativo**: `if (!jogoAtivo) return`
2. **Conte a tentativa**: `tentativas++`
3. **Compare valores**: Use `if/else if/else`
4. **Dê feedback**: Use `mostrarSucesso()`, `mostrarInfo()`, `mostrarErro()`
5. **Verifique fim do jogo**: Se acertou ou chegou no limite

## 🔍 Exemplo de Fluxo

```
1. Usuário clica "Iniciar Jogo"
   → numeroSecreto = 42 (aleatório)
   → tentativas = 0
   → jogoAtivo = true

2. Usuário chuta 30
   → tentativas = 1
   → 30 < 42 → "Muito baixo!"

3. Usuário chuta 50
   → tentativas = 2
   → 50 > 42 → "Muito alto!"

4. Usuário chuta 42
   → tentativas = 3
   → 42 === 42 → "Parabéns! Acertou em 3 tentativas!"
   → jogoAtivo = false
```

## 🎯 Lógica de Comparação

```javascript
if (palpite === numeroSecreto) {
    // ACERTOU! 🎉
    // Parabenizar e parar o jogo
} else if (palpite < numeroSecreto) {
    // Muito baixo 📉
    // Dica: "Tente um número maior"
} else {
    // Muito alto 📈
    // Dica: "Tente um número menor"
}
```

## ⚠️ Casos Especiais

### Jogo Inativo:
```javascript
if (!jogoAtivo) {
    mostrarErro("Inicie um novo jogo primeiro!");
    return;
}
```

### Limite de Tentativas:
```javascript
if (tentativas >= 10) {
    jogoAtivo = false;
    mostrarErro("Fim de jogo! O número era: " + numeroSecreto);
}
```

## 🚀 Próximos Passos

Depois de resolver esta atividade, você entenderá:
- Como gerar números aleatórios
- Como usar variáveis globais para compartilhar estado
- Como controlar o fluxo de um programa
- Como dar feedback interativo ao usuário
- Como implementar lógica de jogo
- Como gerenciar condições de início e fim

Este é seu primeiro jogo completo! 🎮