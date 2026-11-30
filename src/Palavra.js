/**
 * Classe que representa uma palavra secreta do jogo da forca.
 * Demonstra Abstração e Encapsulamento (campos privados com getters).
 */
export class Palavra {
  #texto;
  #dica;
  #categoria;

  constructor(texto, dica, categoria) {
    this.#texto = texto.trim().toUpperCase();
    this.#dica = dica.trim();
    this.#categoria = categoria.trim();
  }

  get texto() {
    return this.#texto;
  }

  get dica() {
    return this.#dica;
  }

  get categoria() {
    return this.#categoria;
  }

  /**
   * Remove acentos e converte para maiúsculas para facilitar comparações
   * (ex.: "Ç" -> "C", "Ã" -> "A").
   */
  static normalizar(valor) {
    return valor
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toUpperCase();
  }

  get textoNormalizado() {
    return Palavra.normalizar(this.#texto);
  }
}
