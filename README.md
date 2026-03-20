# Desafio Tecnico - React Native (Expo)

Aplicativo mobile multiplataforma para cadastro e gestao de lojas e produtos, desenvolvido com Expo + React Native + TypeScript.

## Stack Utilizada

- Expo SDK: `55.0.8`
- React: `19.2.0`
- React Native: `0.83.2`
- Navegacao: `expo-router`
- UI: `@gluestack-ui/themed`
- Estado global: `zustand`
- Mock de back-end: interceptor local de `fetch` para `https://mock.api.local`
- Linguagem: `TypeScript`

## Funcionalidades

### Modulo de Lojas

- Listagem de lojas com nome, endereco e quantidade de produtos
- Cadastro de loja (nome e endereco obrigatorios)
- Edicao de loja
- Exclusao de loja
- Busca por nome ou endereco

### Modulo de Produtos

- Listagem de produtos vinculados a loja selecionada
- Cadastro de produto (nome, categoria e preco)
- Edicao de produto
- Exclusao de produto
- Busca por nome ou categoria

## Arquitetura

Organizacao por dominio/camada:

- `app/`: rotas e telas com Expo Router
- `src/components/`: componentes reutilizaveis
- `src/state/`: store global com Zustand
- `src/repositories/`: camada de acesso a dados (padrao Repository)
- `src/services/`: cliente HTTP da aplicacao
- `src/mocks/`: servidor mock e banco em memoria
- `src/types/`: entidades e contratos TypeScript

## Endpoints Simulados

Base URL simulada: `https://mock.api.local`

- `GET /stores`
- `POST /stores`
- `PUT /stores/:id`
- `DELETE /stores/:id`
- `GET /stores/:storeId/products`
- `POST /stores/:storeId/products`
- `PUT /products/:id`
- `DELETE /products/:id`

O mock server sobe automaticamente no bootstrap do app.

## Requisitos

- Node.js `>= 20`
- npm `>= 10`
- Expo CLI via `npx`

## Instalacao e Execucao

```bash
npm install
npm run typecheck
npx expo start
```

Executar em plataforma especifica:

```bash
npm run android
npm run ios
npm run web
```

## Observacoes

- O backend e totalmente simulado por um interceptor de `fetch`.
- O estado da aplicacao e centralizado no Zustand.
- O projeto foi estruturado para facilitar evolucao e testes.
