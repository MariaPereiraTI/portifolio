# Portfólio Maria Clara Pereira — React + TypeScript + Tailwind (Vite)

## Como rodar

```bash
npm install
npm run dev
```

Abre em http://localhost:5173

## Build de produção

```bash
npm run build
npm run preview
```

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS (mais poucas regras próprias em `src/index.css`)

## Arquitetura

```
src/
  components/     um componente por arquivo
    Hero.tsx               abertura: vídeo que toca ao abrir a página
    VideoBackground.tsx    fundo de seção: o vídeo toca ao entrar na tela
    Nav.tsx / Intro.tsx    navegação e bio
    About.tsx / HighlightCard.tsx
    Projects.tsx / ProjectCard.tsx
    Skills.tsx / SkillGroupRow.tsx
    Experience.tsx / ExperienceItem.tsx
    Contact.tsx / Footer.tsx
    SectionHeading.tsx, BorderedColumn.tsx, SectionDivider.tsx,
    GridMark.tsx, BackgroundGeometry.tsx, Reveal.tsx, LanguageSwitcher.tsx
  data/           dados sem tradução (links, stacks, imagens)
  i18n/           textos em PT, EN e ES (content.ts) e contexto de idioma
  hooks/, lib/    animação de entrada e classes compartilhadas
  types.ts        interfaces compartilhadas
  assets/         imagens em WebP
  App.tsx         composição das seções
  main.tsx        bootstrap do React
```

Princípios seguidos:
- **Separação de dados e apresentação**: conteúdo (`data/`) tipado via `types.ts`, nunca misturado com JSX de layout.
- **Um componente, uma responsabilidade**: seções (`Projects`, `Skills`, `Experience`) orquestram listas; os itens (`ProjectCard`, `SkillGroupCard`, `ExperienceItem`) cuidam da apresentação individual.
- **Estilo via Tailwind**: paleta verde e fonte Archivo registradas em `tailwind.config.js`.
- **Tipagem estrita**: `tsconfig.json` com `strict: true`.

## Editar conteúdo

- Textos (PT, EN, ES): `src/i18n/content.ts`.
- Links, stacks e imagens: `src/data/`.
- Projetos, experiências e grupos de skills são unidos aos textos **pela posição na lista**: ao adicionar ou reordenar, altere `src/data/` e os três idiomas na mesma ordem.
- Paleta e tipografia: `tailwind.config.js`.
