import { EVENTOS } from './contrato';

/**
 * Funções auxiliares que encapsulam o uso de window.dispatchEvent /
 * addEventListener, para que os componentes não lidem com a API crua.
 */

/** Avisa a quem estiver ouvindo (ex.: Micro Pedido) que um prato foi escolhido. */
export function adicionarItemAoPedido(prato) {
  // Envia só os campos que o Pedido precisa, mantendo o contrato enxuto.
  const { id, nome, preco, emoji } = prato;
  window.dispatchEvent(
    new CustomEvent(EVENTOS.ITEM_ADICIONADO, { detail: { prato: { id, nome, preco, emoji } } }),
  );
}

/** Pede ao Micro Pedido que reenvie seu estado atual. */
export function solicitarEstadoDoPedido() {
  window.dispatchEvent(new CustomEvent(EVENTOS.PEDIDO_SOLICITAR_ESTADO));
}

/**
 * Registra um callback para cada atualização do pedido.
 * Retorna a função de cancelamento (útil no cleanup do useEffect).
 */
export function aoAtualizarPedido(callback) {
  const handler = (evento) => callback(evento.detail);
  window.addEventListener(EVENTOS.PEDIDO_ATUALIZADO, handler);
  return () => window.removeEventListener(EVENTOS.PEDIDO_ATUALIZADO, handler);
}
