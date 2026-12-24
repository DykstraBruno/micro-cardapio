import { pratos as pratosPadrao } from '../../data/pratos';
import { adicionarItemAoPedido } from '../../events/pedidoEvents';
import { useQuantidadesNoPedido } from '../../hooks/useQuantidadesNoPedido';
import PratoCard from './PratoCard';

/**
 * Componente principal do Micro Cardápio (é ele que fica exposto via
 * Module Federation como "cardapio/Cardapio").
 *
 * Ele não sabe nada sobre o Micro Pedido: ao clicar em "Adicionar ao pedido"
 * apenas dispara o evento global "cardapio:item-adicionado".
 *
 * @param {object} props
 * @param {string} [props.titulo]  Título exibido no topo.
 * @param {Array}  [props.pratos]  Permite ao host trocar a lista de pratos.
 */
export default function Cardapio({ titulo = 'Cardápio', pratos = pratosPadrao }) {
  const quantidades = useQuantidadesNoPedido();

  return (
    <section className="cardapio" aria-labelledby="cardapio-titulo">
      <h2 id="cardapio-titulo" className="titulo">
        {titulo}
      </h2>

      <div className="grade">
        {pratos.map((prato) => (
          <PratoCard
            key={prato.id}
            prato={prato}
            quantidade={quantidades[prato.id]}
            onAdicionar={adicionarItemAoPedido}
          />
        ))}
      </div>

      <style jsx>{`
        .titulo {
          margin: 0 0 1rem;
          font-size: 1.4rem;
        }
        /* Grade responsiva: 1 coluna no celular, 2+ em telas maiores. */
        .grade {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
          gap: 1rem;
        }
      `}</style>
    </section>
  );
}
