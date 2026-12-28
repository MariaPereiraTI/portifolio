# Portfólio Maria Clara Pereira

React 18 + TypeScript + Tailwind + Vite. Site em português, inglês e espanhol.

## Como rodar

```bash
npm install
npm run dev      # http://localhost:5173
```

Build de produção:

```bash
npm run build
npm run preview
```

Depois de mudar `tailwind.config.js`, reinicie o `npm run dev`.

## Stack

- React 18 + TypeScript (`strict`)
- Vite
- Tailwind CSS 3, com poucas regras próprias em `src/index.css`
- Fontes (Google Fonts): Instrument Serif (títulos), Geist (texto), Noto Sans JP
- `react-icons` para os ícones de contato. As logos das tecnologias são SVGs copiados do Simple Icons (CC0) em `TechIcon.tsx`.

## Página

Ordem: Abertura, Projetos, Sobre (bio e Stack), Trajetória (experiência e conquistas), Contato.

- **Fundo fixo:** um canvas com 120 quadros que avançam com a rolagem, da abertura até o fim dos projetos. Depois disso a imagem fica escura e desfocada. No celular o enquadramento é um close no rosto. Detalhes em [docs/redesign.md](docs/redesign.md).
- **Projetos:** quatro capítulos grandes (Xiaolee Mobile, TrackFund3, ChainPlay, ChegaJunto) e uma lista de texto com os demais.
- **Trajetória:** painel de período fixo à esquerda, que troca conforme o cargo no centro da tela.
- **Acessibilidade:** link "Ir para o conteúdo", foco visível, `prefers-reduced-motion` respeitado (só fades curtos), menu móvel fecha com Esc.

## Arquitetura

```
src/
  components/
    ScrollBackground.tsx   fundo fixo animado pela rolagem
    Hero.tsx, Nav.tsx, SkipLink.tsx, ScrollProgress.tsx
    Projects.tsx           capítulos + lista
      ProjectChapter.tsx, ProjectList.tsx
    About.tsx              bio e Stack
      SkillGroupRow.tsx, TechIcon.tsx
    Experience.tsx         trajetória + conquistas
      ExperienceTimeline.tsx, HighlightCard.tsx, CountUp.tsx
    Contact.tsx, Footer.tsx
    Section.tsx, SectionHeading.tsx, RevealGroup.tsx, Reveal.tsx,
    GridMark.tsx, LanguageSwitcher.tsx
  data/       dados sem tradução (links, stacks, imagens, logos por nome)
  i18n/       textos em PT, EN e ES (content.ts) e contexto de idioma
  hooks/      useInView
  lib/        frames.ts (carga dos quadros), interaction, stagger, typography
  types.ts    interfaces compartilhadas
  assets/     imagens WebP; frames/ (alta) e frames-lo/ (baixa resolução)
```

Princípios:

- **Dados separados da apresentação:** conteúdo em `data/` e `i18n/`, tipado em `types.ts`.
- **Estilo via Tailwind:** a paleta (ink, night, forest, olive, sage, bone, paper) foi tirada dos quadros do fundo e está em `tailwind.config.js`.
- **Pouco movimento:** uma entrada por bloco, `transform`/`opacity` apenas, hover só em dispositivos com mouse.

## Editar conteúdo

- Textos (PT, EN, ES): `src/i18n/content.ts`.
- Links, stacks e imagens: `src/data/`.
- Projetos, experiências e grupos de skills são unidos aos textos **pela posição na lista**: ao adicionar ou reordenar, altere `src/data/` e os três idiomas na mesma ordem.
- Projetos em capítulo: têm `featured` (com papel) ou `chapter: true` em `src/data/projects.ts`.
- Conquistas: `about.highlights` em `content.ts`.
- Paleta e tipografia: `tailwind.config.js`.
