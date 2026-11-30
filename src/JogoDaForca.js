import { Jogo } from "./Jogo.js";
import { Palavra } from "./Palavra.js";

const DESENHOS_FORCA = [
  `
   +---+
   |   |
       |
       |
       |
       |
  =========`,
  `
   +---+
   |   |
   O   |
       |
       |
       |
  =========`,
  `
   +---+
   |   |
   O   |
   |   |
       |
       |
  =========`,
  `
   +---+
   |   |
   O   |
  /|   |
       |
       |
  =========`,
  `
   +---+
   |   |
   O   |
  /|\\  |
       |
       |
  =========`,
  `
   +---+
   |   |
   O   |
  /|\\  |
  /    |
       |
  =========`,
  `
   +---+
   |   |
   O   |
  /|\\  |
  / \\  |
       |
  =========`
];

/**
 * Classe principal do Jogo da Forca.
 * Herda de Jogo e implementa toda a regra de negócio com encapsulamento.
 */
export class JogoDaForca extends Jogo {
  #palavra;
  #maxErros;
  #erros;
  #letrasCorretas;
  #letrasErradas;
  #dicaUsada;
  #status; // "EM_ANDAMENTO" | "VITORIA" | "DERROTA"

  constructor(palavra, maxErros = 6) {
    super("Jogo da Forca");

    if (!(palavra instanceof Palavra)) {
      throw new Error("É necessário informar uma instância válida de Palavra.");
    }

    this.#palavra = palavra;
    this.#maxErros = maxErros;
    this.#erros = 0;
    this.#letrasCorretas = [];
    this.#letrasErradas = [];
    this.#dicaUsada = false;
    this.#status = "EM_ANDAMENTO";

    this.iniciar();
  }

  get categoria() {
    return this.#palavra.categoria;
  }

  get palavraSecreta() {
    return this.#palavra.texto;
  }

  get erros() {
    return this.#erros;
  }

  get tentativasRestantes() {
    return this.#maxErros - this.#erros;
  }

  get letrasErradas() {
    return [...this.#letrasErradas].sort();
  }

  get letrasCorretas() {
    return [...this.#letrasCorretas].sort();
  }

  get status() {
    return this.#status;
  }

  get dicaUsada() {
    return this.#dicaUsada;
  }

  get dica() {
    return this.#dicaUsada ? this.#palavra.dica : null;
  }

  pedirDica() {
    this.#dicaUsada = true;
    return this.#palavra.dica;
  }

  /**
   * Retorna a palavra mascarada com "_" para letras ainda não descobertas.
   * Mantém espaços e hífens visíveis automaticamente.
   */
  obterPalavraMascarada() {
    const caracteres = [];
    const original = this.#palavra.texto;
    const normalizada = this.#palavra.textoNormalizado;

    for (let i = 0; i < original.length; i++) {
      const charOriginal = original[i];
      const charNormalizado = normalizada[i];

      if (charOriginal === " " || charOriginal === "-") {
        caracteres.push(charOriginal);
      } else if (this.#letrasCorretas.includes(charNormalizado)) {
        caracteres.push(charOriginal);
      } else {
        caracteres.push("_");
      }
    }

    return caracteres.join(" ");
  }

  obterDesenhoForca() {
    const indice = Math.min(this.#erros, DESENHOS_FORCA.length - 1);
    return DESENHOS_FORCA[indice];
  }

  /**
   * Processa uma jogada de letra única.
   * Retorna um objeto com { tipo, mensagem } indicando o resultado.
   */
  tentarLetra(entrada) {
    if (!this.emAndamento) {
      return { tipo: "ENCERRADO", mensagem: "O jogo já foi finalizado." };
    }

    const textoLimpo = (entrada || "").trim();
    const letraNormalizada = Palavra.normalizar(textoLimpo);

    if (letraNormalizada.length !== 1 || !/^[A-Z]$/.test(letraNormalizada)) {
      return {
        tipo: "INVALIDA",
        mensagem: "Digite apenas uma única letra válida (A-Z)."
      };
    }

    if (
      this.#letrasCorretas.includes(letraNormalizada) ||
      this.#letrasErradas.includes(letraNormalizada)
    ) {
      return {
        tipo: "REPETIDA",
        mensagem: `Você já tentou a letra "${letraNormalizada}". Tente outra!`
      };
    }

    this.jogadasRealizadas++;

    if (this.#palavra.textoNormalizado.includes(letraNormalizada)) {
      this.#letrasCorretas.push(letraNormalizada);
      this.#atualizarStatus();

      return {
        tipo: "ACERTO",
        mensagem: `Boa! A letra "${letraNormalizada}" existe na palavra.`
      };
    } else {
      this.#letrasErradas.push(letraNormalizada);
      this.#erros++;
      this.#atualizarStatus();

      return {
        tipo: "ERRO",
        mensagem: `Ops! A letra "${letraNormalizada}" não existe na palavra.`
      };
    }
  }

  /**
   * Permite ao jogador tentar adivinhar a palavra inteira de uma vez.
   */
  tentarPalavra(palpite) {
    if (!this.emAndamento) {
      return { tipo: "ENCERRADO", mensagem: "O jogo já foi finalizado." };
    }

    const palpiteNormalizado = Palavra.normalizar((palpite || "").trim());

    if (palpiteNormalizado.length < 2) {
      return {
        tipo: "INVALIDA",
        mensagem: "Digite uma palavra válida para arriscar o chute."
      };
    }

    this.jogadasRealizadas++;

    if (palpiteNormalizado === this.#palavra.textoNormalizado) {
      // Revela todas as letras da palavra
      for (const indice in this.#palavra.textoNormalizado) {
        const letra = this.#palavra.textoNormalizado[indice];
        if (/^[A-Z]$/.test(letra) && !this.#letrasCorretas.includes(letra)) {
          this.#letrasCorretas.push(letra);
        }
      }
      this.#status = "VITORIA";
      this.finalizar();

      return {
        tipo: "ACERTO",
        mensagem: `Na mosca! Você acertou a palavra "${this.#palavra.texto}"!`
      };
    } else {
      this.#erros++;
      this.#atualizarStatus();

      return {
        tipo: "ERRO",
        mensagem: `Palpite incorreto! "${palpite.trim().toUpperCase()}" não é a palavra secreta.`
      };
    }
  }

  #atualizarStatus() {
    if (this.#verificarVitoria()) {
      this.#status = "VITORIA";
      this.finalizar();
    } else if (this.#erros >= this.#maxErros) {
      this.#status = "DERROTA";
      this.finalizar();
    }
  }

  #verificarVitoria() {
    const normalizada = this.#palavra.textoNormalizado;

    for (let i = 0; i < normalizada.length; i++) {
      const char = normalizada[i];
      if (/^[A-Z]$/.test(char) && !this.#letrasCorretas.includes(char)) {
        return false;
      }
    }

    return true;
  }

  /**
   * Sobrescrita de método (Polimorfismo) da classe base Jogo.
   */
  obterResumo() {
    let resultadoTexto;

    switch (this.#status) {
      case "VITORIA":
        resultadoTexto = "Vitória";
        break;
      case "DERROTA":
        resultadoTexto = "Derrota";
        break;
      default:
        resultadoTexto = "Em andamento";
    }

    return `${super.obterResumo()} | Erros: ${this.#erros}/${this.#maxErros} | Status: ${resultadoTexto}`;
  }
}
