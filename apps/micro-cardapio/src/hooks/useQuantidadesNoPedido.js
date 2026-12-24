import { useEffect, useState } from 'react';
import { aoAtualizarPedido, solicitarEstadoDoPedido } from '../events/pedidoEvents';

/**
 * Escuta o evento "pedido:atualizado" e devolve um mapa { idDoPrato: quantidade }.
 * Assim o Cardápio mostra quantas unidades de cada prato já estão no pedido,
 * sem depender diretamente do código do Micro Pedido.
 */
export function useQuantidadesNoPedido() {
  const [quantidades, setQuantidades] = useState({});

  useEffect(() => {
    const cancelar = aoAtualizarPedido(({ itens }) => {
      const mapa = {};
      itens.forEach((item) => {
        mapa[item.id] = item.quantidade;
      });
      setQuantidades(mapa);
    });

    // Se o Pedido já estava montado antes do Cardápio, pede o estado atual.
    solicitarEstadoDoPedido();

    return cancelar;
  }, []);

  return quantidades;
}
