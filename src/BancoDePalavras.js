import { Palavra } from "./Palavra.js";

/**
 * Classe responsável por armazenar e sortear palavras do jogo.
 * Demonstra uso de Arrays (push, length, sort) e Objetos/Instâncias.
 */
export class BancoDePalavras {
  #palavras;

  constructor() {
    this.#palavras = [];
    this.#carregarPalavrasPadrao();
  }

  #carregarPalavrasPadrao() {
    const iniciais = [
      // Programação & POO (conceitos da aula)
      new Palavra("JAVASCRIPT", "Linguagem criada pela Netscape usada na web e no Node.js", "Programação"),
      new Palavra("HERANÇA", "Pilar da POO que permite uma classe herdar características de outra", "Programação"),
      new Palavra("POLIMORFISMO", "Pilar da POO em que métodos têm comportamentos diferentes em subclasses", "Programação"),
      new Palavra("ENCAPSULAMENTO", "Pilar da POO que protege os dados internos de uma classe", "Programação"),
      new Palavra("ABSTRAÇÃO", "Pilar da POO que modela objetos do mundo real no código", "Programação"),
      new Palavra("REACT NATIVE", "Framework criado pelo Facebook para desenvolvimento mobile", "Programação"),
      new Palavra("INSTÂNCIA", "Objeto concreto criado a partir de uma classe", "Programação"),

      // Animais
      new Palavra("CAPIVARA", "Maior roedor do mundo, muito comum no Brasil", "Animais"),
      new Palavra("PINGUIM", "Ave que não voa e vive em regiões frias", "Animais"),
      new Palavra("CAMALEÃO", "Réptil famoso por mudar de cor", "Animais"),
      new Palavra("TUCANO", "Ave tropical conhecida pelo bico grande e colorido", "Animais"),

      // Filmes & Jogos
      new Palavra("INTERESTELAR", "Filme de ficção científica sobre viagem no espaço e buracos negros", "Entretenimento"),
      new Palavra("MINECRAFT", "Jogo sandbox famoso por seus blocos", "Entretenimento"),
      new Palavra("ZELDA", "Franquia clássica da Nintendo protagonizada por Link", "Entretenimento"),
      new Palavra("MATRIX", "Filme famoso pela escolha entre a pílula azul e a vermelha", "Entretenimento")
    ];

    for (let i = 0; i < iniciais.length; i++) {
      this.#palavras.push(iniciais[i]);
    }
  }

  adicionar(palavra) {
    if (!(palavra instanceof Palavra)) {
      throw new Error("O item adicionado deve ser uma instância de Palavra.");
    }
    this.#palavras.push(palavra);
  }

  listarCategorias() {
    const categorias = [];

    for (let i = 0; i < this.#palavras.length; i++) {
      const cat = this.#palavras[i].categoria;
      if (!categorias.includes(cat)) {
        categorias.push(cat);
      }
    }

    return categorias.sort();
  }

  /**
   * @param {string | null} [categoria]
   */
  sortear(categoria = null) {
    let candidatas = this.#palavras;

    if (categoria) {
      candidatas = [];
      for (let i = 0; i < this.#palavras.length; i++) {
        if (this.#palavras[i].categoria === categoria) {
          candidatas.push(this.#palavras[i]);
        }
      }
    }

    if (candidatas.length === 0) {
      throw new Error("Nenhuma palavra disponível para a categoria selecionada.");
    }

    const indiceAleatorio = Math.floor(Math.random() * candidatas.length);
    return candidatas[indiceAleatorio];
  }
}
