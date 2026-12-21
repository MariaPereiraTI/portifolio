# Redesign: "O corte"

Mapa do trabalho na branch `redesign/corte`. Nada do site foi alterado ainda.

## Objetivo

Estética própria e de acabamento alto, mantendo a essência da Maki Zenin, sem encher a página de animações.

## Essência, sem copiar a personagem

| Ideia | Como vira design |
| --- | --- |
| Força construída, sem atalho | Tipografia pesada, poucos elementos, nada ornamental |
| Lâmina | O corte diagonal que organiza a página |
| Cicatrizes | As marcas com pontos que o site já tem |
| Verde | Paleta atual, com um tom claro de "lâmina" usado só no corte |

Não usar nome, rosto, roupa, armas reconhecíveis, artes ou modelos da personagem.

## Estrutura da página

| Ordem | Seção | Conteúdo |
| --- | --- | --- |
| 1 | Hero | Nome enorme, foto cortada na diagonal, uma linha de função |
| 2 | Destaques | Xiaolee Mobile, TrackFund3, ChainPlay |
| 3 | Índice | ChainTax, Xiaolee AI Agent, Xiaolee Landing, Jurisense, ChegaJunto, Recall |
| 4 | Trajetória | Bio, conquistas e experiência em ordem cronológica |
| 5 | Stack | Incluir TypeScript, Go, React Native, Solana e Rust |
| 6 | Contato | Chamada grande e links |

## 3D

É viável tecnicamente (three.js com React Three Fiber), com custo de peso e de modelagem.

| Opção | O que é | Avaliação |
| --- | --- | --- |
| A. Lâmina original em 3D | Objeto estilizado que executa o corte no Hero | **Recomendada.** Geometria simples, feita em código ou Blender |
| B. Personagem original em 3D | Guerreira própria, inspirada na essência | Precisa de artista ou modelador; alto custo |
| C. Ilustração original em camadas | Arte 2D com profundidade leve | Boa e leve; precisa de ilustração |

Regras para qualquer 3D:

- Carregar só depois do texto aparecer; a página funciona sem ele.
- Imagem estática no celular fraco, sem WebGL ou com movimento reduzido.
- Meta: até 250 KB de JavaScript extra (comprimido) e modelo abaixo de 500 KB. Hoje o site tem 60 KB.
- Parar de renderizar fora da tela.

Dependências novas (`three`, `@react-three/fiber`): só entram se o protótipo justificar.

## Movimento

- Um momento orquestrado: o corte na abertura (~900ms).
- Revelação por `clip-path` apenas nos 3 destaques, uma vez.
- Botões com `scale(0.97)` em 160ms; hover só com mouse.
- Menu de idioma abre a partir do botão (~150ms).
- Movimento reduzido: sem deslocamento, apenas fades curtos.
- Referência: https://github.com/emilkowalski/skills

## Arquivos

| Destino | Arquivos |
| --- | --- |
| Manter | `i18n/`, `data/`, `types.ts`, `LanguageSwitcher.tsx` |
| Reescrever | `Hero.tsx`, `Projects.tsx`, `ProjectCard.tsx`, `About.tsx`, `Experience.tsx`, `Skills.tsx`, `Contact.tsx`, `index.css`, `tailwind.config.js` |
| Provável remoção | `BorderedColumn.tsx`, `SectionDivider.tsx`, `BackgroundGeometry.tsx`, `Reveal.tsx` |

`Hero.tsx` (~380 linhas) será dividido em navegação, abertura e bio. Os projetos passam a ter um `id`, para os textos não dependerem da posição na lista.

## Etapas

1. Protótipos do Hero (2 ou 3 versões, uma delas com a lâmina 3D), isolados do site.
2. Base: tipografia, grid e tokens de movimento.
3. Destaques e índice.
4. Demais seções e celular.
5. Acabamento: movimento, acessibilidade, desempenho e teste em celular real.

## Pendências

- [x] Papéis: Xiaolee Mobile (front-end), TrackFund3 (só back-end), ChainPlay (só front-end).
- [x] 3D: testar a opção A. Explorar a B (personagem original) depois.
- [x] Vídeo do Xiaolee Mobile: `~/Downloads/WhatsApp Video 2026-12-20 at 11.24.26.mp4` (79s, 478×850). Para o site: cortar a barra de status, tirar o áudio, fazer um trecho curto e não mostrar o menu com o endereço da carteira.
- [ ] Capturas ou gravação do ChainPlay em boa resolução.
- [x] Hero escolhido: Golpe com o nome cortado da Fenda (já no site).
- [ ] Próxima etapa: base visual e destaques.
