import { lazy } from 'react';

/**
 * Componentes remotos carregados sob demanda com React.lazy.
 *
 * "cardapio/Cardapio" e "pedido/Pedido" não existem no disco do container:
 * o Module Federation resolve esses imports baixando o remoteEntry.js de
 * cada micro (veja os "remotes" em next.config.js).
 */
export const CardapioRemoto = lazy(() => import('cardapio/Cardapio'));
export const PedidoRemoto = lazy(() => import('pedido/Pedido'));
