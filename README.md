# Jogo da Forca V2.0 (React Native + Expo)

Evolução do projeto **Jogo da Forca** (`v1.0` no console JavaScript -> **`v2.0` com interface gráfica em React Native & Expo**), mantendo e reutilizando as classes de Programação Orientada a Objetos da versão anterior.

## Novidades da V2.0 (Slide 29)

- Interface mobile/web construída em **React Native + Expo** (`App.tsx`) com `View`, `Text`, `Image`, `TouchableOpacity`, `ScrollView` e `StyleSheet`.
- Desenho visual da forca que evolui a cada erro (cabeça, tronco, braços e pernas).
- Teclado virtual interativo com destaque visual de acertos e erros.
- Filtro de categorias, placar de vitórias/derrotas e revelação de dica.
- Reaproveitamento direto das classes `Palavra`, `BancoDePalavras`, `Jogo` e `JogoDaForca` da V1.0.

## Histórico de Versões (Git)

- **`v1.0`**: Versão original em JavaScript executada pelo console (ainda disponível via `npm run console`).
- **`v2.0`**: Versão aprimorada com interface gráfica em React Native + Expo.

## Como executar

```powershell
npm install
npx expo start
```

### Rodar a versão console (V1.0) ou testes

```powershell
npm run console
npm test
```
