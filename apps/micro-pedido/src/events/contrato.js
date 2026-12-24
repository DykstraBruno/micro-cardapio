/**
 * Contrato de eventos globais entre os micro frontends.
 *
 * Os micros NÃO importam código um do outro: eles conversam apenas por
 * CustomEvents disparados em `window`. Por isso o mesmo contrato (nomes dos
 * eventos e formato do `detail`) é repetido em cada micro. Se mudar aqui,
 * mude também em apps/micro-cardapio/src/events/contrato.js.
 */
export const EVENTOS = {
  /**
   * Disparado pelo Cardápio quando o usuário clica em "Adicionar ao pedido".
   * detail: { prato: { id, nome, preco, emoji } }
   */
  ITEM_ADICIONADO: 'cardapio:item-adicionado',

  /**
   * Disparado pelo Pedido sempre que a lista de itens muda.
   * detail: { itens: [{ id, nome, preco, emoji, quantidade }], totalItens, valorTotal }
   */
  PEDIDO_ATUALIZADO: 'pedido:atualizado',

  /**
   * Disparado por quem acabou de montar e quer saber o estado atual do pedido.
   * O Pedido responde reemitindo PEDIDO_ATUALIZADO.
   * detail: nenhum
   */
  PEDIDO_SOLICITAR_ESTADO: 'pedido:solicitar-estado',
};
