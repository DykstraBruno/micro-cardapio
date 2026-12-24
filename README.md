# 🍽️ Sabor Distribuído: sistema de pedidos com Micro Frontends

Sistema de pedidos de restaurante dividido em **três aplicações Next.js independentes**, integradas em tempo de execução com **Webpack Module Federation**.

| Aplicação | Pasta | Porta | Papel no Module Federation |
|---|---|---|---|
| **Container App** | [`apps/container`](apps/container) | 3000 | **Host**: consome os dois micros |
| **Micro Cardápio** | [`apps/micro-cardapio`](apps/micro-cardapio) | 3001 | **Remote**: expõe `./Cardapio` |
| **Micro Pedido** | [`apps/micro-pedido`](apps/micro-pedido) | 3002 | **Remote**: expõe `./Pedido` |

O repositório é um **monorepo** (npm workspaces): um só repositório, mas cada app tem o próprio `package.json`, `next.config.js` e servidor, e pode ser executado, testado e publicado sozinho.

---

## Stack

- **Next.js 14.2** com **Pages Router**. O plugin de Module Federation para Next suporta apenas as versões 12 a 15 e somente o Pages Router.
- **React 18**
- **@module-federation/nextjs-mf 8.8**, o plugin oficial de Module Federation para Next.js
- **styled-jsx** (já vem com o Next) para CSS com escopo por componente e responsivo
- **JavaScript** puro

---

## Como rodar

### Pré-requisitos

- Node.js **18.17+** (testado com Node 20 e 24)
- npm 9+

### 1. Instalar as dependências (uma vez, na raiz)

```bash
npm install
```

### 2. Rodar tudo junto (modo desenvolvimento)

```bash
npm run dev
```

Esse comando sobe os três servidores em paralelo (usando `concurrently`). Depois, abra:

- **http://localhost:3000**: Container App, com o sistema completo integrado
- http://localhost:3001: Micro Cardápio sozinho
- http://localhost:3002: Micro Pedido sozinho

> Os micros precisam estar rodando para o container conseguir carregá-los. Se um deles estiver desligado, o container mostra um aviso só no lugar daquele micro e o resto da página continua funcionando.

### 3. Rodar cada micro individualmente

Cada app pode ser iniciado sozinho, a partir da raiz:

```bash
npm run dev:cardapio    # http://localhost:3001
npm run dev:pedido      # http://localhost:3002
npm run dev:container   # http://localhost:3000 (precisa dos dois micros no ar)
```

Ou de dentro da pasta do app:

```bash
cd apps/micro-cardapio
npm run dev
```

**Testando os micros isoladamente (modo standalone):**

- **Micro Cardápio (3001):** a página mostra o cardápio e, embaixo, um **log dos eventos** que ele dispara a cada clique em "Adicionar ao pedido".
- **Micro Pedido (3002):** a página tem botões que **simulam o Cardápio**, disparando o mesmo evento que ele dispararia. Assim dá para testar o Pedido sem o outro micro.

### 4. Build e execução de produção

```bash
npm run build   # gera o build dos 3 apps (micros primeiro, depois o container)
npm start       # sobe os 3 em modo produção
```

### Trocando portas ou endereços dos micros

O container procura os micros em `http://localhost:3001` e `http://localhost:3002`. Para usar outros endereços, defina as variáveis de ambiente **ao rodar ou gerar o build do container**:

```bash
# Ex.: porta 3001 ocupada → rode o cardápio na 3011
npm run dev -w micro-cardapio -- -p 3011
CARDAPIO_URL=http://localhost:3011 npm run dev -w container
```

| Variável | Padrão |
|---|---|
| `CARDAPIO_URL` | `http://localhost:3001` |
| `PEDIDO_URL` | `http://localhost:3002` |

> No Windows (PowerShell): `$env:CARDAPIO_URL="http://localhost:3011"; npm run dev -w container`

---

## Como funciona o Module Federation

```
            ┌───────────────────────────── Navegador ─────────────────────────────┐
            │                                                                      │
            │   Container (localhost:3000)                                         │
            │   ┌──────────────────────────────────────────────────────────────┐   │
            │   │ lazy(() => import('cardapio/Cardapio'))                       │   │
            │   │ lazy(() => import('pedido/Pedido'))                           │   │
            │   └──────────┬───────────────────────────────────┬───────────────┘   │
            └──────────────┼───────────────────────────────────┼───────────────────┘
                           │ baixa remoteEntry.js              │ baixa remoteEntry.js
                           ▼                                   ▼
             Micro Cardápio (localhost:3001)       Micro Pedido (localhost:3002)
             exposes: './Cardapio'                 exposes: './Pedido'
```

1. **Os micros (remotes)** usam o `NextFederationPlugin` com `exposes` no [`next.config.js`](apps/micro-cardapio/next.config.js). No build, o plugin gera o arquivo `/_next/static/chunks/remoteEntry.js`, que funciona como um "catálogo" dos módulos que o micro oferece.

   ```js
   // apps/micro-cardapio/next.config.js
   new NextFederationPlugin({
     name: 'cardapio',
     filename: 'static/chunks/remoteEntry.js',
     exposes: { './Cardapio': './src/components/Cardapio/index.js' },
   });
   ```

2. **O container (host)** declara esses micros em `remotes` no seu [`next.config.js`](apps/container/next.config.js):

   ```js
   remotes: {
     cardapio: 'cardapio@http://localhost:3001/_next/static/chunks/remoteEntry.js',
     pedido:   'pedido@http://localhost:3002/_next/static/chunks/remoteEntry.js',
   }
   ```

3. **No código do container**, os imports `cardapio/Cardapio` e `pedido/Pedido` são carregados sob demanda com **`React.lazy`** ([`src/remotes/index.js`](apps/container/src/remotes/index.js)) e renderizados dentro de **`Suspense`** + um **Error Boundary** ([`src/components/RemoteBoundary.js`](apps/container/src/components/RemoteBoundary.js)):

   ```jsx
   export const CardapioRemoto = lazy(() => import('cardapio/Cardapio'));

   <RemoteBoundary nome="Cardápio">        {/* ErrorBoundary + Suspense */}
     <CardapioRemoto titulo="Nosso cardápio" />
   </RemoteBoundary>
   ```

4. **Dependências compartilhadas:** `react`, `react-dom`, `next` e `styled-jsx` são compartilhados como **singletons** pelo plugin. Os micros usam a mesma instância de React do container, sem baixar uma cópia duplicada.

---

## Como funciona a comunicação entre os micros

Os micros **não importam código um do outro**. A conversa entre eles acontece só por **eventos globais do navegador** (`CustomEvent` disparado com `window.dispatchEvent` e ouvido com `window.addEventListener`). Isso mantém o acoplamento baixo: cada micro conhece apenas o **contrato** dos eventos, não a implementação do outro.

### Contrato de eventos

Definido em [`apps/micro-cardapio/src/events/contrato.js`](apps/micro-cardapio/src/events/contrato.js) (com cópia idêntica no Micro Pedido):

| Evento | Quem dispara | Quem ouve | `detail` |
|---|---|---|---|
| `cardapio:item-adicionado` | Cardápio | Pedido | `{ prato: { id, nome, preco, emoji } }` |
| `pedido:atualizado` | Pedido | Cardápio, Container | `{ itens, totalItens, valorTotal }` |
| `pedido:solicitar-estado` | Cardápio | Pedido | nenhum |

### Fluxo

```
 Usuário clica "Adicionar ao pedido"
              │
              ▼
 ┌─────────────────┐  cardapio:item-adicionado   ┌─────────────────┐
 │  Micro Cardápio │ ──────────────────────────► │  Micro Pedido   │
 │                 │                             │  (useReducer)   │
 │  mostra "2× no  │ ◄────────────────────────── │  adiciona item, │
 │  pedido" no card│      pedido:atualizado      │  recalcula total│
 └─────────────────┘              │              └─────────────────┘
                                  ▼
                       ┌─────────────────────┐
                       │ Container (header)  │
                       │ contador 🛒 3       │
                       └─────────────────────┘
```

1. O usuário clica em **"Adicionar ao pedido"** no Cardápio, que dispara `cardapio:item-adicionado` com os dados do prato ([`pedidoEvents.js`](apps/micro-cardapio/src/events/pedidoEvents.js)).
2. O Micro Pedido ouve esse evento no hook [`usePedido`](apps/micro-pedido/src/hooks/usePedido.js), adiciona o item (ou soma 1 à quantidade) e **publica** o novo estado em `pedido:atualizado`.
3. Quem tiver interesse ouve `pedido:atualizado`:
   - o **Cardápio** mostra o selo "2× no pedido" em cada prato ([`useQuantidadesNoPedido`](apps/micro-cardapio/src/hooks/useQuantidadesNoPedido.js));
   - o **Container** atualiza o contador do carrinho no cabeçalho ([`useTotalItens`](apps/container/src/hooks/useTotalItens.js)).
4. Alterações feitas **dentro do Pedido** (botões +, −, remover, limpar) também publicam `pedido:atualizado`, então o Cardápio e o cabeçalho ficam sempre em sincronia.
5. **Handshake de estado:** se o Cardápio montar depois do Pedido, ele dispara `pedido:solicitar-estado` e o Pedido responde reenviando o estado atual, para que nenhum micro fique desatualizado.

Todo o acesso a `window.dispatchEvent`/`addEventListener` fica encapsulado nos arquivos `src/events/pedidoEvents.js` de cada micro, e os listeners são removidos no cleanup dos `useEffect`.

---

## Estrutura de pastas

```
.
├── package.json                  # workspaces + scripts para rodar tudo
├── apps/
│   ├── container/                # HOST (porta 3000)
│   │   ├── next.config.js        # remotes: cardapio, pedido
│   │   ├── pages/
│   │   │   ├── _app.js
│   │   │   ├── _document.js
│   │   │   └── index.js          # layout: cardápio + pedido
│   │   └── src/
│   │       ├── components/
│   │       │   ├── Header.js         # contador de itens
│   │       │   └── RemoteBoundary.js # Suspense + ErrorBoundary
│   │       ├── events/contrato.js
│   │       ├── hooks/
│   │       │   ├── useIsClient.js
│   │       │   └── useTotalItens.js
│   │       ├── remotes/index.js      # React.lazy dos micros
│   │       └── styles/globals.css
│   │
│   ├── micro-cardapio/           # REMOTE (porta 3001)
│   │   ├── next.config.js        # exposes: ./Cardapio
│   │   ├── pages/index.js        # página standalone + log de eventos
│   │   └── src/
│   │       ├── components/Cardapio/
│   │       │   ├── index.js          # ponto exposto
│   │       │   ├── Cardapio.js
│   │       │   └── PratoCard.js
│   │       ├── data/pratos.js        # lista estática de pratos
│   │       ├── events/
│   │       │   ├── contrato.js       # nomes dos eventos
│   │       │   └── pedidoEvents.js   # dispatch/listen encapsulados
│   │       ├── hooks/useQuantidadesNoPedido.js
│   │       ├── styles/globals.css
│   │       └── utils/formatarPreco.js
│   │
│   └── micro-pedido/             # REMOTE (porta 3002)
│       ├── next.config.js        # exposes: ./Pedido
│       ├── pages/index.js        # página standalone + simulador
│       └── src/
│           ├── components/Pedido/
│           │   ├── index.js          # ponto exposto
│           │   ├── Pedido.js
│           │   └── ItemPedido.js
│           ├── events/
│           │   ├── contrato.js
│           │   └── pedidoEvents.js
│           ├── hooks/usePedido.js    # reducer + ponte com os eventos
│           ├── styles/globals.css
│           └── utils/formatarPreco.js
```

Cada app separa as pastas por responsabilidade: **components** (UI), **events** (comunicação), **hooks** (estado/efeitos), **data** (dados), **utils** e **styles**.

---

## Responsividade

- **Mobile first:** no celular, o cardápio aparece em uma coluna com o pedido logo abaixo. O ícone 🛒 no cabeçalho rola a página até o pedido.
- **A partir de 900px:** o cardápio fica à esquerda (grade de 2 colunas) e o pedido fica **fixo (sticky)** à direita.
- Os cards usam `grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr))`, então se adaptam a qualquer largura. Em telas pequenas, o botão "Adicionar ao pedido" ocupa a largura toda para facilitar o toque.
- Acessibilidade: botões com `aria-label`, foco visível (`:focus-visible`) e contagem anunciada com `aria-live`.

---

## Decisões técnicas e observações

- **Renderização dos micros apenas no cliente.** O container usa `useIsClient` para renderizar os micros só depois de montar no navegador. A comunicação depende de `window`, e assim o servidor do container não precisa buscar os micros durante o SSR, o que deixa a integração mais simples e estável.
- **`NEXT_PRIVATE_LOCAL_WEBPACK=true`:** o plugin exige que o Next use o webpack instalado no projeto em vez da cópia embutida. Os scripts definem essa variável via `cross-env`, então funciona em Windows, macOS e Linux.
- **Versões fixadas (`overrides` na raiz):** `webpack@5.101.0` e `enhanced-resolve@5.18.3`. Versões mais novas do `enhanced-resolve` mudaram uma API interna e quebram o build do plugin (erro `_resolveContext_stack.delete is not a function`).
- **Cuidado com `id` no HTML:** o navegador cria `window[id]` para elementos com `id`. Um `<div id="pedido">` sobrescreveria o global `pedido` que o Module Federation usa para o remote e causaria o erro `RUNTIME-002`. Por isso a área do pedido no container usa `id="secao-pedido"`.
- **Error Boundary por micro:** se um micro cair, só a área dele mostra o aviso. O resto da aplicação continua funcionando.
