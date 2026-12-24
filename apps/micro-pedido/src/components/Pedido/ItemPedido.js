import { formatarPreco } from '../../utils/formatarPreco';

/**
 * Linha de um item no pedido, com controles de quantidade e remoção.
 *
 * @param {object}   props
 * @param {object}   props.item        { id, nome, emoji, preco, quantidade }
 * @param {Function} props.onAumentar  Soma 1 à quantidade.
 * @param {Function} props.onDiminuir  Subtrai 1 (remove ao chegar a 0).
 * @param {Function} props.onRemover   Remove o item inteiro.
 */
export default function ItemPedido({ item, onAumentar, onDiminuir, onRemover }) {
  return (
    <li className="item">
      <span className="emoji" aria-hidden="true">
        {item.emoji}
      </span>

      <div className="info">
        <span className="nome">{item.nome}</span>
        <span className="unitario">{formatarPreco(item.preco)} cada</span>
      </div>

      <div className="quantidade" role="group" aria-label={`Quantidade de ${item.nome}`}>
        <button type="button" onClick={() => onDiminuir(item.id)} aria-label="Diminuir">
          −
        </button>
        <span aria-live="polite">{item.quantidade}</span>
        <button type="button" onClick={() => onAumentar(item.id)} aria-label="Aumentar">
          +
        </button>
      </div>

      <strong className="subtotal">{formatarPreco(item.preco * item.quantidade)}</strong>

      <button
        type="button"
        className="remover"
        onClick={() => onRemover(item.id)}
        aria-label={`Remover ${item.nome} do pedido`}
        title="Remover"
      >
        ✕
      </button>

      <style jsx>{`
        /* Duas linhas: [emoji | nome | remover] e [quantidade | subtotal].
           Assim o nome não é cortado mesmo com a coluna do pedido estreita. */
        .item {
          display: grid;
          grid-template-columns: auto 1fr auto;
          grid-template-areas:
            'emoji info remover'
            'emoji quantidade subtotal';
          align-items: center;
          column-gap: 0.75rem;
          row-gap: 0.4rem;
          padding: 0.8rem 0;
          border-bottom: 1px solid #f0ebe3;
        }
        .emoji {
          grid-area: emoji;
          align-self: start;
          font-size: 1.6rem;
        }
        .info {
          grid-area: info;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .nome {
          font-weight: 600;
          line-height: 1.25;
        }
        .unitario {
          font-size: 0.8rem;
          color: #888;
        }
        .quantidade {
          grid-area: quantidade;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }
        .quantidade button,
        .remover {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          border: 1px solid #e5ded3;
          background: #fff;
          font: inherit;
          cursor: pointer;
        }
        .quantidade button:hover {
          background: #fff4e6;
        }
        .quantidade span {
          min-width: 1.2rem;
          text-align: center;
          font-weight: 600;
        }
        .subtotal {
          grid-area: subtotal;
          text-align: right;
        }
        .remover {
          grid-area: remover;
          justify-self: end;
          border-color: transparent;
          color: #b91c1c;
        }
        .remover:hover {
          background: #fee2e2;
        }
        button:focus-visible {
          outline: 2px solid #fdba74;
          outline-offset: 1px;
        }
      `}</style>
    </li>
  );
}
