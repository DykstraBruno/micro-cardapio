/**
 * Subconjunto do contrato de eventos usado pelo container.
 * O contrato completo está em apps/micro-cardapio/src/events/contrato.js
 * e apps/micro-pedido/src/events/contrato.js.
 */
export const EVENTOS = {
  /** detail: { itens, totalItens, valorTotal } */
  PEDIDO_ATUALIZADO: 'pedido:atualizado',
};
