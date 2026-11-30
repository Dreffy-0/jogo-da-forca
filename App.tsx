import { StatusBar } from 'expo-status-bar';
import { useMemo, useRef, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { BancoDePalavras } from './src/BancoDePalavras';
import { JogoDaForca } from './src/JogoDaForca';

const LINHAS_TECLADO = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

function DesenhoForcaVisual({ erros }: { erros: number }) {
  return (
    <View style={styles.forcaCanvas}>
      {/* Estrutura da forca */}
      <View style={styles.base} />
      <View style={styles.poste} />
      <View style={styles.topo} />
      <View style={styles.corda} />

      {/* Partes do boneco conforme os erros (1 a 6) */}
      {erros >= 1 && <View style={styles.cabeca} />}
      {erros >= 2 && <View style={styles.tronco} />}
      {erros >= 3 && <View style={[styles.braco, styles.bracoEsquerdo]} />}
      {erros >= 4 && <View style={[styles.braco, styles.bracoDireito]} />}
      {erros >= 5 && <View style={[styles.perna, styles.pernaEsquerda]} />}
      {erros >= 6 && <View style={[styles.perna, styles.pernaDireita]} />}
    </View>
  );
}

export default function App() {
  const banco = useMemo(() => new BancoDePalavras(), []);
  const categorias = useMemo(() => ['Aleatória', ...banco.listarCategorias()], [banco]);

  const [categoriaSelecionada, setCategoriaSelecionada] = useState<string>('Aleatória');
  const jogoRef = useRef<JogoDaForca>(new JogoDaForca(banco.sortear(null)));
  const [, setVersaoTela] = useState<number>(0);
  const [mensagem, setMensagem] = useState<string>(
    'Escolha uma letra no teclado abaixo para começar!'
  );
  const [placar, setPlacar] = useState({ vitorias: 0, derrotas: 0 });

  const jogo = jogoRef.current;

  function iniciarNovaPartida(categoria: string = categoriaSelecionada) {
    const filtro = categoria === 'Aleatória' ? null : categoria;
    jogoRef.current = new JogoDaForca(banco.sortear(filtro));
    setCategoriaSelecionada(categoria);
    setMensagem('Nova palavra sorteada! Boa sorte!');
    setVersaoTela((v) => v + 1);
  }

  function pressionarLetra(letra: string) {
    if (!jogo.emAndamento) return;

    const resultado = jogo.tentarLetra(letra);
    setMensagem(resultado.mensagem);

    if (jogo.status === 'VITORIA') {
      setPlacar((prev) => ({ ...prev, vitorias: prev.vitorias + 1 }));
      setMensagem(`Parabéns! Você descobriu "${jogo.palavraSecreta}"!`);
    } else if (jogo.status === 'DERROTA') {
      setPlacar((prev) => ({ ...prev, derrotas: prev.derrotas + 1 }));
      setMensagem(`Game Over! A palavra era "${jogo.palavraSecreta}".`);
    }

    setVersaoTela((v) => v + 1);
  }

  function revelarDica() {
    const dica = jogo.pedirDica();
    setMensagem(`Dica revelada: ${dica}`);
    setVersaoTela((v) => v + 1);
  }

  const letrasMascaradas = jogo.obterPalavraMascarada().split(' ');

  return (
    <View style={styles.tela}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollConteudo} showsVerticalScrollIndicator={false}>
        {/* Cabeçalho */}
        <View style={styles.cabecalho}>
          <View style={styles.tituloLinha}>
            <Image
              source={require('./assets/forca-logo.png')}
              style={styles.logo}
              resizeMode="contain"
              accessible
              accessibilityLabel="Logo do Jogo da Forca"
            />
            <View>
              <Text style={styles.titulo}>JOGO DA FORCA</Text>
              <Text style={styles.subtitulo}>Versão 2.0 • React Native + POO</Text>
            </View>
          </View>

          <View style={styles.placarContainer}>
            <View style={styles.placarItem}>
              <Text style={styles.placarValorVitoria}>{placar.vitorias}</Text>
              <Text style={styles.placarLabel}>Vitórias</Text>
            </View>
            <View style={styles.placarItem}>
              <Text style={styles.placarValorDerrota}>{placar.derrotas}</Text>
              <Text style={styles.placarLabel}>Derrotas</Text>
            </View>
          </View>
        </View>

        {/* Seletor de categorias */}
        <View style={styles.categoriasLinha}>
          {categorias.map((cat) => {
            const ativa = cat === categoriaSelecionada;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.chipCategoria, ativa && styles.chipCategoriaAtiva]}
                onPress={() => iniciarNovaPartida(cat)}
              >
                <Text style={[styles.chipTexto, ativa && styles.chipTextoAtivo]}>{cat}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Painel central com desenho da forca e status */}
        <View style={styles.cartaoForca}>
          <View style={styles.infoTopo}>
            <Text style={styles.badgeCategoria}>{jogo.categoria.toUpperCase()}</Text>
            <Text style={styles.tentativasTexto}>
              Tentativas: {jogo.tentativasRestantes} / 6
            </Text>
          </View>

          <DesenhoForcaVisual erros={jogo.erros} />

          {/* Palavra secreta mascarada */}
          <View style={styles.palavraContainer}>
            {letrasMascaradas.map((caractere, idx) => (
              <View
                key={idx}
                style={[
                  styles.caixaLetra,
                  caractere === '' && styles.caixaEspaco,
                ]}
              >
                <Text style={styles.textoLetra}>{caractere}</Text>
              </View>
            ))}
          </View>

          {/* Mensagem de feedback */}
          <View
            style={[
              styles.bannerMensagem,
              jogo.status === 'VITORIA' && styles.bannerVitoria,
              jogo.status === 'DERROTA' && styles.bannerDerrota,
            ]}
          >
            <Text style={styles.textoMensagem}>{mensagem}</Text>
          </View>

          {/* Dica */}
          {jogo.dicaUsada && jogo.dica && (
            <View style={styles.caixaDica}>
              <Text style={styles.textoDica}>Dica: {jogo.dica}</Text>
            </View>
          )}
        </View>

        {/* Botões de ação */}
        <View style={styles.acoesLinha}>
          <TouchableOpacity
            style={[styles.botaoSecundario, (!jogo.emAndamento || jogo.dicaUsada) && styles.botaoDesabilitado]}
            onPress={revelarDica}
            disabled={!jogo.emAndamento || jogo.dicaUsada}
          >
            <Text style={styles.textoBotaoSecundario}>
              {jogo.dicaUsada ? 'Dica Exibida' : 'Pedir Dica'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoPrimario}
            onPress={() => iniciarNovaPartida()}
          >
            <Text style={styles.textoBotaoPrimario}>Nova Partida</Text>
          </TouchableOpacity>
        </View>

        {/* Teclado virtual */}
        <View style={styles.tecladoContainer}>
          {LINHAS_TECLADO.map((linha, idxLinha) => (
            <View key={idxLinha} style={styles.tecladoLinha}>
              {linha.map((letra) => {
                const acertou = jogo.letrasCorretas.includes(letra);
                const errou = jogo.letrasErradas.includes(letra);
                const usada = acertou || errou;

                return (
                  <TouchableOpacity
                    key={letra}
                    style={[
                      styles.tecla,
                      acertou && styles.teclaCerta,
                      errou && styles.teclaErrada,
                    ]}
                    onPress={() => pressionarLetra(letra)}
                    disabled={usada || !jogo.emAndamento}
                  >
                    <Text style={[styles.textoTecla, usada && styles.textoTeclaUsada]}>
                      {letra}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  scrollConteudo: {
    paddingTop: 52,
    paddingBottom: 32,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  cabecalho: {
    width: '100%',
    maxWidth: 460,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  tituloLinha: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 44,
    height: 44,
    marginRight: 10,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F8FAFC',
    letterSpacing: 1,
  },
  subtitulo: {
    fontSize: 12,
    color: '#38BDF8',
    fontWeight: '600',
  },
  placarContainer: {
    flexDirection: 'row',
    backgroundColor: '#1E293B',
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  placarItem: {
    alignItems: 'center',
    marginHorizontal: 6,
  },
  placarValorVitoria: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4ADE80',
  },
  placarValorDerrota: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F87171',
  },
  placarLabel: {
    fontSize: 10,
    color: '#94A3B8',
  },
  categoriasLinha: {
    width: '100%',
    maxWidth: 460,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 14,
  },
  chipCategoria: {
    backgroundColor: '#1E293B',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    margin: 4,
    borderWidth: 1,
    borderColor: '#334155',
  },
  chipCategoriaAtiva: {
    backgroundColor: '#0284C7',
    borderColor: '#38BDF8',
  },
  chipTexto: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
  },
  chipTextoAtivo: {
    color: '#FFFFFF',
  },
  cartaoForca: {
    width: '100%',
    maxWidth: 460,
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 14,
  },
  infoTopo: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badgeCategoria: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#38BDF8',
    backgroundColor: '#0C4A6E',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  tentativasTexto: {
    fontSize: 13,
    fontWeight: '600',
    color: '#E2E8F0',
  },
  forcaCanvas: {
    width: 170,
    height: 155,
    position: 'relative',
    marginVertical: 8,
  },
  base: {
    position: 'absolute',
    bottom: 6,
    left: 20,
    width: 90,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#94A3B8',
  },
  poste: {
    position: 'absolute',
    bottom: 10,
    left: 42,
    width: 6,
    height: 135,
    borderRadius: 3,
    backgroundColor: '#94A3B8',
  },
  topo: {
    position: 'absolute',
    top: 10,
    left: 42,
    width: 82,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#94A3B8',
  },
  corda: {
    position: 'absolute',
    top: 16,
    left: 118,
    width: 4,
    height: 20,
    backgroundColor: '#FBBF24',
  },
  cabeca: {
    position: 'absolute',
    top: 34,
    left: 106,
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 4,
    borderColor: '#F87171',
  },
  tronco: {
    position: 'absolute',
    top: 62,
    left: 118,
    width: 4,
    height: 40,
    borderRadius: 2,
    backgroundColor: '#F87171',
  },
  braco: {
    position: 'absolute',
    top: 72,
    width: 26,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#F87171',
  },
  bracoEsquerdo: {
    left: 96,
    transform: [{ rotate: '-35deg' }],
  },
  bracoDireito: {
    left: 118,
    transform: [{ rotate: '35deg' }],
  },
  perna: {
    position: 'absolute',
    top: 108,
    width: 28,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#F87171',
  },
  pernaEsquerda: {
    left: 96,
    transform: [{ rotate: '-50deg' }],
  },
  pernaDireita: {
    left: 116,
    transform: [{ rotate: '50deg' }],
  },
  palavraContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 14,
  },
  caixaLetra: {
    minWidth: 26,
    height: 36,
    marginHorizontal: 3,
    marginVertical: 4,
    borderBottomWidth: 3,
    borderBottomColor: '#38BDF8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  caixaEspaco: {
    borderBottomWidth: 0,
    minWidth: 12,
  },
  textoLetra: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#F8FAFC',
  },
  bannerMensagem: {
    width: '100%',
    backgroundColor: '#0F172A',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  bannerVitoria: {
    backgroundColor: '#14532D',
    borderColor: '#4ADE80',
  },
  bannerDerrota: {
    backgroundColor: '#7F1D1D',
    borderColor: '#F87171',
  },
  textoMensagem: {
    color: '#F8FAFC',
    fontSize: 13,
    textAlign: 'center',
    fontWeight: '600',
  },
  caixaDica: {
    width: '100%',
    marginTop: 10,
    backgroundColor: '#422006',
    borderColor: '#F59E0B',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
  },
  textoDica: {
    color: '#FDE68A',
    fontSize: 13,
    textAlign: 'center',
  },
  acoesLinha: {
    width: '100%',
    maxWidth: 460,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  botaoPrimario: {
    flex: 1,
    backgroundColor: '#0284C7',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 6,
  },
  textoBotaoPrimario: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  botaoSecundario: {
    flex: 1,
    backgroundColor: '#334155',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 6,
  },
  botaoDesabilitado: {
    opacity: 0.45,
  },
  textoBotaoSecundario: {
    color: '#F8FAFC',
    fontWeight: 'bold',
    fontSize: 14,
  },
  tecladoContainer: {
    width: '100%',
    maxWidth: 460,
    alignItems: 'center',
  },
  tecladoLinha: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 8,
  },
  tecla: {
    width: 32,
    height: 42,
    borderRadius: 8,
    backgroundColor: '#334155',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2.5,
  },
  teclaCerta: {
    backgroundColor: '#16A34A',
  },
  teclaErrada: {
    backgroundColor: '#991B1B',
    opacity: 0.55,
  },
  textoTecla: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: 'bold',
  },
  textoTeclaUsada: {
    color: '#E2E8F0',
  },
});
