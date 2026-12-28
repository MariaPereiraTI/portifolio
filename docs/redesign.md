# Redesign: "O corte"

Registro do trabalho na branch `redesign/corte` (a `main` guarda o site antigo).

## Objetivo

Um portfólio de acabamento alto, com estética própria, sem encher a página de animações. Referência de movimento: https://github.com/emilkowalski/skills

## Direção visual

- **Fundo:** uma animação de 120 quadros de uma personagem de anime, fixa na tela e controlada pela rolagem. É o elemento marcante da página, e o resto é quieto.
- **Paleta:** tirada dos próprios quadros. ink `#070d09`, night `#101b14`, forest `#27392c`, olive `#58694f`, sage `#a4ad9b`, bone `#dedfd3`, paper `#eeede3`.
- **Tipografia:** Instrument Serif nos títulos, Geist no texto, poucas fontes.
- **Final:** contato e rodapé em fundo sage, para fechar a página com contraste.
- **Cicatriz:** a marca `PlusMark` nas linhas dos títulos, herdada do site antigo.

## Estrutura da página

| Ordem | Seção | Conteúdo |
| --- | --- | --- |
| 1 | Abertura | Nome, função, uma ação ("Ver projetos"), status e formação |
| 2 | Projetos | Quatro capítulos (Xiaolee Mobile, TrackFund3, ChainPlay, ChegaJunto) e uma lista de texto com os demais |
| 3 | Sobre | Bio e Stack (TypeScript, React, React Native, Tailwind, Python, FastAPI), com logos |
| 4 | Trajetória | Experiência (linha do tempo com painel fixo) e conquistas |
| 5 | Contato | Título grande, e-mail e links |

A Stack lista só o que é usado com confiança. Os papéis são: Xiaolee Mobile (front-end), TrackFund3 (só back-end), ChainPlay (só front-end).

## Fundo animado (`ScrollBackground.tsx`, `lib/frames.ts`)

- Um único canvas fixo. A rolagem vai de 0 ao início da seção Sobre e percorre os 120 quadros, com mola amortecida e mistura de quadros vizinhos.
- Depois dos projetos a imagem fica escura, desfocada e dessaturada.
- **Desktop:** a personagem é deslocada 12% para a direita, com sombra à esquerda para o texto.
- **Celular (abaixo de 768 px):** close no rosto, cobrindo a tela e centralizado nele.
- **Peso:** dois conjuntos, alto (9,7 MB) e baixo (4,3 MB). O baixo é usado em telas abaixo de ~1500 px e em conexões econômicas (Save-Data, 2g, 3g). Só um quadro a cada três fica decodificado, mais uma janela móvel. O restante é baixado em tempo ocioso.
- **Medido em 1440 px:** 0,4 MB de quadros aos 3 s e 1,7 MB aos 6 s.

## Movimento

- Entrada única por bloco: sequência curta (`RevealGroup`), `clip-path`, linhas que se desenham, contagem dos números.
- Barra de progresso de 2 px no topo. Navegação fixa que some ao rolar para baixo e volta ao rolar para cima.
- A Trajetória tem painel fixo que troca o período conforme o cargo no centro. Os capítulos de projetos têm parallax de até 3%.
- Botões com `scale(0.97)`. Hover só onde há mouse (`hoverOnlyWhenSupported`).
- `prefers-reduced-motion`: sem deslocamento, só fades curtos, sem parallax.
- A rolagem nunca é sequestrada (sem snap).

## Acessibilidade

Link "Ir para o conteúdo", `main` com foco programático, textos pequenos com contraste reforçado, alvos de toque de ao menos 40 px nos ícones do rodapé, menu móvel com Esc. Ainda não houve teste com leitor de tela nem com ferramenta automática de contraste.

## Riscos e pendências

- [ ] **Personagem:** o fundo lembra uma personagem existente (Maki Zenin). Há risco de direitos autorais ou de remoção do site. Trocar por arte original ou própria antes de divulgar.
- [ ] Frases de resultado para TrackFund3 e ChainPlay (Xiaolee Mobile e ChegaJunto já têm).
- [ ] Capturas ou gravação do ChainPlay em boa resolução. O link do Xiaolee Mobile ainda aponta para a landing.
- [ ] Detalhar as atividades do Google Student Ambassador (2026.2).
- [ ] Testar em celular real (fluidez do fundo), em EN e ES, e com leitor de tela.
- [ ] Limpeza: `three`, `src/components/Blade.tsx` e `prototypes/` vêm dos protótipos e não são usados pelo site.
- [ ] Abrir o pull request para a `main`.
