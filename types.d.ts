declare module './src/Palavra' {
  export class Palavra {
    constructor(texto: string, dica: string, categoria: string);
    readonly texto: string;
    readonly dica: string;
    readonly categoria: string;
    readonly textoNormalizado: string;
    static normalizar(valor: string): string;
  }
}

declare module './src/BancoDePalavras' {
  import { Palavra } from './src/Palavra';
  export class BancoDePalavras {
    constructor();
    adicionar(palavra: Palavra): void;
    listarCategorias(): string[];
    sortear(categoria?: string | null): Palavra;
  }
}

declare module './src/JogoDaForca' {
  import { Palavra } from './src/Palavra';
  export type StatusForca = 'EM_ANDAMENTO' | 'VITORIA' | 'DERROTA';
  export interface ResultadoJogada {
    tipo: 'ENCERRADO' | 'INVALIDA' | 'REPETIDA' | 'ACERTO' | 'ERRO';
    mensagem: string;
  }
  export class JogoDaForca {
    constructor(palavra: Palavra, maxErros?: number);
    readonly nome: string;
    readonly emAndamento: boolean;
    readonly jogadasRealizadas: number;
    readonly categoria: string;
    readonly palavraSecreta: string;
    readonly erros: number;
    readonly tentativasRestantes: number;
    readonly letrasErradas: string[];
    readonly letrasCorretas: string[];
    readonly status: StatusForca;
    readonly dicaUsada: boolean;
    readonly dica: string | null;
    pedirDica(): string;
    obterPalavraMascarada(): string;
    obterDesenhoForca(): string;
    tentarLetra(entrada: string): ResultadoJogada;
    tentarPalavra(palpite: string): ResultadoJogada;
    obterResumo(): string;
  }
}
