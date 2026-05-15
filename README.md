# Jornada do Crescimento

InfoApp premium sobre desenvolvimento infantil (0-24 meses), desenvolvido com React + Vite + TailwindCSS.

## Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior
- npm v9 ou superior

## Setup

```bash
# 1. Instalar dependências
cd jornada-crescimento
npm install

# 2. Rodar em modo desenvolvimento
npm run dev

# 3. Build de produção
npm run build

# 4. Preview do build
npm run preview
```

O app abre em `http://localhost:5173`

## Estrutura do projeto

```
src/
├── assets/          — Ícones e assets estáticos
├── components/
│   ├── ui/          — Componentes base (Button, Card, Input, Toggle, ...)
│   ├── layout/      — AppLayout com tab bar e Outlet
│   └── features/    — Componentes de domínio (MilestoneItem, TummyTimer, ...)
├── context/         — BabyContext, ThemeContext, AudioContext
├── data/            — JSON de fases, marcos, atividades, artigos, ...
├── hooks/           — useLongPress, usePullToRefresh
├── pages/           — 21 rotas, todas implementadas
│   └── onboarding/  — Fluxo de cadastro
├── styles/          — variables.css (design tokens) + index.css (Tailwind + utilitários)
└── utils/           — ageCalculator, phaseFinder, dailyTipSelector, storage
```

## Funcionalidades

- **Onboarding completo** (5 telas) com cadastro do bebê (nome, nascimento, sexo, foto)
- **Cálculo automático** de idade e fase baseado na data de nascimento
- **Checklist de marcos** persistente com confete, toast e foto opcional
- **Cronômetro Tummy Time** com histórico semanal em gráfico Recharts
- **Galeria de conquistas** com upload base64 e geração de card para compartilhar (canvas 1080×1080)
- **Player de áudios** mockado com mini player, full player e modo mãos-livres
- **Modo escuro** com toggle no Perfil
- **Sistema de alerta inteligente** (3+ marcos-chave não marcados após 30 dias)
- **Glossário** com busca em tempo real e accordion
- **Quando se preocupar** com sinais organizados por faixa etária
- **Tela Premium** (sem fluxo de pagamento real)

## Stack técnica

- React 18 + Vite (JavaScript, sem TypeScript)
- TailwindCSS com design tokens via CSS variables
- React Router DOM v6 com lazy loading em todas as rotas
- Framer Motion (animações)
- Lucide React (ícones outline)
- Recharts (gráfico Tummy Time)
- Context API (BabyContext, ThemeContext, AudioContext)
- localStorage exclusivo para persistência

## Dados mockados

Todos os dados estão em `/src/data/*.json`:
- `phases.json` — 6 fases (0-24 meses)
- `milestones.json` — 50+ marcos categorizados
- `activities.json` — 25+ atividades por fase
- `alerts.json` — alertas e "o que evitar" por fase
- `dailyTips.json` — 60+ dicas por fase
- `articles.json` — 8 artigos completos
- `glossary.json` — 14 termos com definições e relacionados
- `worrySigns.json` — sinais de atenção por faixa etária
- `audios.json` — 14 áudios mockados

## Licença

Conteúdo autoral — uso educacional.
