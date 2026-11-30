/**
 * Classe base abstrata para representar um jogo genérico.
 * Demonstra Herança e Polimorfismo quando estendida por JogoDaForca.
 */
export class Jogo {
  constructor(nome) {
    this.nome = nome;
    this.emAndamento = false;
    this.jogadasRealizadas = 0;
  }

  iniciar() {
    this.emAndamento = true;
    this.jogadasRealizadas = 0;
  }

  finalizar() {
    this.emAndamento = false;
  }

  obterResumo() {
    return `${this.nome} | Jogadas: ${this.jogadasRealizadas}`;
  }
}
