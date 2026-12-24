import Head from 'next/head';
import Pedido from '../src/components/Pedido';
import { simularItemAdicionado } from '../src/events/pedidoEvents';

/** Pratos de exemplo para testar o micro sem o Cardápio. */
const PRATOS_DE_TESTE = [
  { id: 'teste-1', nome: 'Prato de teste A', preco: 25, emoji: '🍝' },
  { id: 'teste-2', nome: 'Prato de teste B', preco: 18.5, emoji: '🌮' },
];

/**
 * Página de desenvolvimento do Micro Pedido (modo standalone, porta 3002).
 *
 * Os botões abaixo disparam o MESMO evento que o Cardápio dispararia,
 * permitindo testar o Pedido isoladamente.
 */
export default function PedidoStandalone() {
  return (
    <>
      <Head>
        <title>Micro Pedido (standalone)</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="pagina">
        <div className="simulador">
          <p>
            Modo standalone do <strong>Micro Pedido</strong>. Simule o Cardápio:
          </p>
          <div className="botoes">
            {PRATOS_DE_TESTE.map((prato) => (
              <button key={prato.id} type="button" onClick={() => simularItemAdicionado(prato)}>
                + {prato.emoji} {prato.nome}
              </button>
            ))}
          </div>
        </div>

        <Pedido />
      </main>

      <style jsx>{`
        .pagina {
          max-width: 520px;
          margin: 0 auto;
          padding: 1.5rem 1rem 3rem;
        }
        .simulador {
          margin-bottom: 1.5rem;
          padding: 0.75rem 1rem;
          background: #ecfeff;
          border: 1px dashed #67e8f9;
          border-radius: 10px;
        }
        .simulador p {
          margin: 0 0 0.5rem;
        }
        .botoes {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .botoes button {
          padding: 0.5rem 0.8rem;
          border: 1px solid #67e8f9;
          border-radius: 8px;
          background: #fff;
          font: inherit;
          cursor: pointer;
        }
      `}</style>
    </>
  );
}
