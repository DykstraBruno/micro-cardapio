import { usePedido } from '../../hooks/usePedido';
import { formatarPreco } from '../../utils/formatarPreco';
import ItemPedido from './ItemPedido';

/**
 * Componente principal do Micro Pedido (exposto via Module Federation como
 * "pedido/Pedido").
 *
 * Toda a comunicação com o Cardápio acontece dentro do hook usePedido,
 * por meio de eventos globais em `window`.
 *
 * @param {object} props
 * @param {string} [props.titulo]  Título exibido no topo.
 */
export default function Pedido({ titulo = 'Seu pedido' }) {
  const { itens, totalItens, valorTotal, aumentar, diminuir, remover, limpar } = usePedido();
  const vazio = itens.length === 0;

  return (
    <section className="pedido" aria-labelledby="pedido-titulo">
      <header className="cabecalho">
        <h2 id="pedido-titulo">{titulo}</h2>
        {!vazio && (
          <button type="button" className="limpar" onClick={limpar}>
            Limpar
          </button>
        )}
      </header>

      {vazio ? (
        <div className="vazio">
          <span aria-hidden="true">🛒</span>
          <p>Seu pedido está vazio.</p>
          <small>Escolha pratos no cardápio para adicioná-los aqui.</small>
        </div>
      ) : (
        <>
          <ul className="lista">
            {itens.map((item) => (
              <ItemPedido
                key={item.id}
                item={item}
                onAumentar={aumentar}
                onDiminuir={diminuir}
                onRemover={remover}
              />
            ))}
          </ul>

          <footer className="total">
            <span>
              Total ({totalItens} {totalItens === 1 ? 'item' : 'itens'})
            </span>
            <strong>{formatarPreco(valorTotal)}</strong>
          </footer>

          <button type="button" className="finalizar" onClick={() => alert('Pedido enviado! 🎉')}>
            Finalizar pedido
          </button>
        </>
      )}

      <style jsx>{`
        .pedido {
          background: #fff;
          border: 1px solid #ece7df;
          border-radius: 14px;
          padding: 1.25rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
        }
        .cabecalho {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        h2 {
          margin: 0;
          font-size: 1.3rem;
        }
        .limpar {
          border: 0;
          background: none;
          color: #b91c1c;
          font: inherit;
          font-size: 0.85rem;
          cursor: pointer;
          text-decoration: underline;
        }
        .vazio {
          text-align: center;
          padding: 2rem 0.5rem;
          color: #777;
        }
        .vazio span {
          font-size: 2.5rem;
        }
        .vazio p {
          margin: 0.5rem 0 0.25rem;
          font-weight: 600;
          color: #444;
        }
        .lista {
          list-style: none;
          margin: 0.75rem 0 0;
          padding: 0;
        }
        .total {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-top: 1rem;
          font-size: 1.05rem;
        }
        .total strong {
          font-size: 1.3rem;
          color: #c2410c;
        }
        .finalizar {
          width: 100%;
          margin-top: 1rem;
          padding: 0.8rem;
          border: 0;
          border-radius: 10px;
          background: #16a34a;
          color: #fff;
          font: inherit;
          font-weight: 700;
          cursor: pointer;
        }
        .finalizar:hover {
          background: #15803d;
        }
        .finalizar:focus-visible {
          outline: 3px solid #86efac;
          outline-offset: 2px;
        }
      `}</style>
    </section>
  );
}
