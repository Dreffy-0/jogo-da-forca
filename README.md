# Jogo da Forca

Implementação de um **Jogo da Forca** interativo via console em **JavaScript (Node.js)**, aplicando os conceitos de Programação Orientada a Objetos (POO) e fundamentos de JavaScript vistos em aula.

## Conceitos aplicados

- **POO**:
  - **Abstração**: classes `Palavra`, `BancoDePalavras`, `Jogo`, `JogoDaForca` e `ConsoleForca`.
  - **Encapsulamento**: propriedades privadas (`#`) com getters e validação de estado.
  - **Herança**: `JogoDaForca extends Jogo`.
  - **Polimorfismo**: sobrescrita do método `obterResumo()` na classe `JogoDaForca`.
- **JavaScript**:
  - Variáveis `let` e `const` com nomenclatura `camelCase`.
  - Tipos de dados (números, strings, booleanos, objetos, arrays, funções).
  - Operadores matemáticos, comparativos e lógicos.
  - Condicionais (`if`, `else if`, `else`, `switch`) e laços (`for`, `for...in`, `while`, `do...while`).
  - Manipulação de arrays (`push`, `length`, `sort`, `includes`).

## Como executar

Requisito: **Node.js 18+** instalado.

```bash
cd jogo-da-forca
npm start
```

Ou diretamente:

```bash
node src/index.js
```

## Como rodar os testes

```bash
npm test
```
