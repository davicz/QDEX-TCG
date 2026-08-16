# QDEX TCG Mobile

Base inicial do app mobile do QDEX construída com Expo e React Native.

## Stack

- Expo
- React Native
- TypeScript
- Expo Router
- TanStack Query
- Zustand

## Estrutura inicial

- `app/`: rotas e telas
- `src/components/`: componentes reutilizáveis
- `src/features/`: dados e hooks por domínio
- `src/lib/`: infraestrutura compartilhada
- `src/store/`: estado global leve
- `src/theme/`: tokens visuais

## Telas criadas

- `Inicio`
- `Colecao`
- `Scan`
- `Mercado`
- `Perfil`

## Como rodar

```bash
npm install
npm run start
```

Depois:

- `a`: abre Android
- `i`: abre iOS
- `w`: abre Web

## Proximos passos

- conectar Supabase Auth
- modelar acesso à API FastAPI
- integrar camera real no fluxo de scan
- ligar watchlists, alerts e preços em tempo real
