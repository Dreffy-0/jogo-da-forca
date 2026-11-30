import assert from "node:assert/strict";
import { Palavra } from "../src/Palavra.js";
import { BancoDePalavras } from "../src/BancoDePalavras.js";
import { JogoDaForca } from "../src/JogoDaForca.js";

function testarNormalizacao() {
  const palavra = new Palavra("Abstração", "Pilar da POO", "Programação");
  assert.equal(palavra.texto, "ABSTRAÇÃO");
  assert.equal(palavra.textoNormalizado, "ABSTRACAO");
}

function testarVitoriaPorLetras() {
  const palavra = new Palavra("HERANÇA", "Pilar da POO", "Programação");
  const jogo = new JogoDaForca(palavra);

  assert.equal(jogo.obterPalavraMascarada(), "_ _ _ _ _ _ _");

  assert.equal(jogo.tentarLetra("c").tipo, "ACERTO");
  assert.equal(jogo.obterPalavraMascarada(), "_ _ _ _ _ Ç _");

  assert.equal(jogo.tentarLetra("c").tipo, "REPETIDA");
  assert.equal(jogo.tentarLetra("1").tipo, "INVALIDA");
  assert.equal(jogo.tentarLetra("z").tipo, "ERRO");
  assert.equal(jogo.erros, 1);

  for (const letra of ["h", "e", "r", "a", "n"]) {
    jogo.tentarLetra(letra);
  }

  assert.equal(jogo.status, "VITORIA");
  assert.equal(jogo.emAndamento, false);
  assert.equal(jogo.obterPalavraMascarada(), "H E R A N Ç A");
}

function testarDerrotaPorErros() {
  const palavra = new Palavra("JS", "Linguagem", "Programação");
  const jogo = new JogoDaForca(palavra, 3);

  jogo.tentarLetra("a");
  jogo.tentarLetra("b");
  jogo.tentarLetra("c");

  assert.equal(jogo.status, "DERROTA");
  assert.equal(jogo.tentativasRestantes, 0);
  assert.equal(jogo.emAndamento, false);
}

function testarChutePalavraInteira() {
  const palavra = new Palavra("React Native", "Framework mobile", "Programação");
  const jogo = new JogoDaForca(palavra);

  assert.equal(jogo.obterPalavraMascarada(), "_ _ _ _ _   _ _ _ _ _ _");
  assert.equal(jogo.tentarPalavra("react native").tipo, "ACERTO");
  assert.equal(jogo.status, "VITORIA");
}

function testarBancoDePalavras() {
  const banco = new BancoDePalavras();
  const categorias = banco.listarCategorias();
  assert.ok(categorias.includes("Programação"));

  const sorteada = banco.sortear("Programação");
  assert.equal(sorteada.categoria, "Programação");
}

testarNormalizacao();
testarVitoriaPorLetras();
testarDerrotaPorErros();
testarChutePalavraInteira();
testarBancoDePalavras();

console.log("Todos os testes do Jogo da Forca passaram com sucesso!");
