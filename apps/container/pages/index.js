import Head from 'next/head';
import Header from '../src/components/Header';
import RemoteBoundary from '../src/components/RemoteBoundary';
import { useIsClient } from '../src/hooks/useIsClient';
import { CardapioRemoto, PedidoRemoto } from '../src/remotes';

/**
 * Página principal: compõe a tela com os dois micro frontends.
 *
 *  ┌──────────── Header (container) ────────────┐
 *  │  Cardápio (micro 3001)  │  Pedido (micro 3002) │
 *  └────────────────────────────────────────────┘
 *
 * Os micros são renderizados apenas no navegador (useIsClient), pois
 * se comunicam por eventos de `window`.
 */
export default function Home() {
  const isClient = useIsClient();

  return (
    <>
      <Head>
        <title>Sabor Distribuído · Pedidos</title>
      </Head>

      <Header />

      <main className="layout">
        <div className="area-cardapio">
          {isClient && (
            <RemoteBoundary nome="Cardápio">
              <CardapioRemoto titulo="Nosso cardápio" />
            </RemoteBoundary>
          )}
        </div>

        {/* Atenção: o id NÃO pode ser "pedido" nem "cardapio". O navegador cria
            window[id] para elementos com id, o que sobrescreveria o global
            usado pelo Module Federation para o remote de mesmo nome. */}
        <aside id="secao-pedido" className="area-pedido">
          {isClient && (
            <RemoteBoundary nome="Pedido">
              <PedidoRemoto titulo="Seu pedido" />
            </RemoteBoundary>
          )}
        </aside>
      </main>

      <style jsx>{`
        /* Mobile first: uma coluna, pedido abaixo do cardápio. */
        .layout {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1.5rem 1rem 3rem;
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        /* Desktop: cardápio à esquerda, pedido fixo à direita. */
        @media (min-width: 900px) {
          .layout {
            grid-template-columns: minmax(0, 2fr) minmax(320px, 1fr);
            align-items: start;
          }
          .area-pedido {
            position: sticky;
            top: 88px;
          }
        }
      `}</style>
    </>
  );
}
