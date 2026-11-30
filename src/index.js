import readline from "node:readline";
import { stdin as input, stdout as output } from "node:process";
import { BancoDePalavras } from "./BancoDePalavras.js";
import { JogoDaForca } from "./JogoDaForca.js";

/**
 * Classe responsável pela interação com o usuário via console.
 */
class ConsoleForca {
  #rl;
  #banco;
  #placar;

  constructor() {
    this.#rl = readline.createInterface({ input, output });
    this.#banco = new BancoDePalavras();
    this.#placar = { vitorias: 0, derrotas: 0 };
  }

  #perguntar(texto) {
    return new Promise((resolve) => {
      this.#rl.question(texto, (resposta) => resolve(resposta));
    });
  }

  async iniciar() {
    console.log("========================================");
    console.log("         JOGO DA FORCA EM JS            ");
    console.log("========================================");

    let jogarNovamente = true;

    do {
      const categoriaEscolhida = await this.#escolherCategoria();
      const palavraSorteada = this.#banco.sortear(categoriaEscolhida);
      const jogo = new JogoDaForca(palavraSorteada);

      await this.#executarPartida(jogo);

      const resposta = await this.#perguntar("\nDeseja jogar novamente? (S/N): ");
      jogarNovamente = resposta.trim().toUpperCase() === "S";
    } while (jogarNovamente);

    console.log("\n========================================");
    console.log(`Placar final -> Vitórias: ${this.#placar.vitorias} | Derrotas: ${this.#placar.derrotas}`);
    console.log("Obrigado por jogar! Até a próxima.");
    console.log("========================================");

    this.#rl.close();
  }

  async #escolherCategoria() {
    const categorias = this.#banco.listarCategorias();

    console.log("\nEscolha uma categoria:");
    console.log("  0 - Aleatória (todas as categorias)");

    for (let i = 0; i < categorias.length; i++) {
      console.log(`  ${i + 1} - ${categorias[i]}`);
    }

    while (true) {
      const opcaoTexto = (await this.#perguntar("Digite o número da opção: ")).trim();
      const opcao = Number(opcaoTexto);

      if (opcaoTexto === "0") {
        return null;
      }

      if (opcaoTexto !== "" && Number.isInteger(opcao) && opcao >= 1 && opcao <= categorias.length) {
        return categorias[opcao - 1];
      }

      console.log("Opção inválida. Tente novamente.");
    }
  }

  async #executarPartida(jogo) {
    let ultimaMensagem = "Boa sorte! Digite uma letra, 'dica' para ver a dica ou 'chutar' para arriscar a palavra.";

    while (jogo.emAndamento) {
      this.#renderizarTela(jogo, ultimaMensagem);

      const entrada = (await this.#perguntar("\nDigite uma letra (ou 'dica' / 'chutar'): ")).trim();
      const comando = entrada.toLowerCase();

      switch (comando) {
        case "dica": {
          const dica = jogo.pedirDica();
          ultimaMensagem = `DICA: ${dica}`;
          break;
        }
        case "chutar": {
          const palpite = await this.#perguntar("Qual é a palavra completa? ");
          const resultado = jogo.tentarPalavra(palpite);
          ultimaMensagem = resultado.mensagem;
          break;
        }
        default: {
          const resultado = jogo.tentarLetra(entrada);
          ultimaMensagem = resultado.mensagem;
          break;
        }
      }
    }

    this.#renderizarTela(jogo, ultimaMensagem);

    if (jogo.status === "VITORIA") {
      this.#placar.vitorias++;
      console.log(`\nPARABÉNS! Você venceu! A palavra era: ${jogo.palavraSecreta}`);
    } else {
      this.#placar.derrotas++;
      console.log(`\nGAME OVER! Você foi enforcado. A palavra era: ${jogo.palavraSecreta}`);
    }

    console.log(`Resumo: ${jogo.obterResumo()}`);
  }

  #renderizarTela(jogo, mensagem) {
    console.log("\n----------------------------------------");
    console.log(`Categoria: ${jogo.categoria}`);
    console.log(jogo.obterDesenhoForca());
    console.log(`\nPalavra: ${jogo.obterPalavraMascarada()}`);
    console.log(`Tentativas restantes: ${jogo.tentativasRestantes}`);
    console.log(
      `Letras erradas: ${jogo.letrasErradas.length > 0 ? jogo.letrasErradas.join(", ") : "Nenhuma"}`
    );

    if (jogo.dicaUsada) {
      console.log(`Dica: ${jogo.dica}`);
    }

    console.log(`\n> ${mensagem}`);
  }
}

const app = new ConsoleForca();
app.iniciar();
