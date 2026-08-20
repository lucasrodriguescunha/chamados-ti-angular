# Sistema de Chamados de TI — Angular

Aplicação web para abertura e acompanhamento de chamados de suporte técnico, feita em **Angular 21**, com componentes standalone e estado reativo baseado em **signals**.

Projeto de estudo focado na API de sinais (`signal`, `computed`, `effect`), no control flow do template (`@for` / `@empty`) e na tipagem do domínio com `interface` e union types.

> Versão em Angular do [chamados-ti](https://github.com/lucasrodriguescunha/chamados-ti), que resolve o mesmo problema em TypeScript puro e manipulação direta do DOM.

## Pré-requisitos

- **Node.js 20.19+, 22.12+ ou 24+** (o npm já vem junto) — instalador em <https://nodejs.org>

Versões anteriores não são aceitas pelo Angular 21, que declara essa faixa em `engines`.

## Como rodar

```bash
git clone https://github.com/lucasrodriguescunha/chamados-ti-angular.git
cd chamados-ti-angular
npm install
npm start
```

O `npm start` sobe o servidor de desenvolvimento do Angular CLI. Acesse <http://localhost:4200>. A página recarrega sozinha a cada arquivo salvo.

> **O `npm run build` não gera um site estático.** Este projeto usa renderização no servidor
> (`"outputMode": "server"` no `angular.json`), então o build produz duas pastas dentro de
> `dist/chamados-ti-angular/`:
>
> ```
> browser/   # arquivos enviados ao navegador
> server/    # server.mjs, o Express que renderiza o HTML
> ```
>
> Abrir `browser/index.html` direto no navegador entrega uma página sem conteúdo. Para ver o
> build rodando, use `npm run serve:ssr:chamados-ti-angular`, que sobe o Express em
> <http://localhost:4000>.

## Scripts

| Comando                                 | O que faz                                           |
| --------------------------------------- | --------------------------------------------------- |
| `npm start`                             | Sobe o servidor de desenvolvimento (porta 4200)     |
| `npm run build`                         | Compila para `dist/` (browser + servidor SSR)       |
| `npm run watch`                         | Recompila a cada alteração, em modo desenvolvimento |
| `npm test`                              | Roda os testes unitários com Vitest                 |
| `npm run serve:ssr:chamados-ti-angular` | Serve o build com SSR (porta 4000)                  |
| `npm run format`                        | Formata o código com Prettier                       |
| `npm run format:check`                  | Verifica a formatação sem alterar arquivos          |

## Estrutura do projeto

```
chamados-ti-angular/
├── dist/                        # Saída do build (não editar)
├── public/                      # Arquivos servidos como estão (favicon)
├── src/
│   ├── app/
│   │   ├── models/chamado.ts    # Interface Chamado
│   │   ├── types/               # Prioridade, Status, Setor
│   │   ├── app.ts               # Componente raiz: signals e ações
│   │   ├── app.html             # Template: toolbar, ações e lista
│   │   ├── app.css              # Estilos do componente
│   │   ├── app.routes.ts        # Rotas do navegador
│   │   ├── app.config.ts        # Providers (router, hydration)
│   │   ├── app.routes.server.ts # Rotas do servidor
│   │   └── app.config.server.ts # Providers do servidor
│   ├── styles.css               # Tokens Material Design 3 e reset
│   ├── index.html               # Documento base
│   ├── main.ts                  # Bootstrap no navegador
│   ├── main.server.ts           # Bootstrap no servidor
│   └── server.ts                # Express usado pelo SSR
├── angular.json                 # Configuração do workspace e do build
└── tsconfig.json                # Configuração do compilador
```

## Como o estado funciona

A lista de chamados vive em um `signal` dentro do componente raiz, e o total é um `computed`
derivado dela — nunca sai de sincronia nem fica negativo:

```ts
public readonly chamados = signal<Chamado[]>([]);
public readonly totalChamados = computed<number>(() => this.chamados().length);
```

As ações trocam a lista por uma nova versão (`update` / `set`) em vez de alterá-la no lugar, e o
template reage sozinho via `@for` com `track chamado.id`.

## Status e próximos passos

- [x] Modelagem dos tipos (`Prioridade`, `Status`, `Setor`)
- [x] Interface `Chamado`
- [x] Lista de chamados em um `signal`
- [x] Total derivado com `computed`
- [x] Renderização da lista com `@for` / `@empty`
- [x] Ações de adicionar, encerrar e resetar chamados
- [x] Estilos com tokens Material Design 3 e tema claro/escuro
- [x] Renderização no servidor (SSR) com hydration
- [ ] Formulário de abertura de chamado com Reactive Forms
- [ ] Encerrar chamado mudando o `status`, hoje remove o último da lista
- [ ] Filtro por status e busca por ID ou título
- [ ] Persistência dos chamados
- [ ] Atualizar o `app.spec.ts` gerado pelo CLI, que ainda espera o título padrão
- [ ] Testes cobrindo as ações do componente

## Autor

Lucas Rodrigues Cunha — <https://github.com/lucasrodriguescunha>
