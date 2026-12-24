import { EVENTOS } from './contrato';

/**
 * Funções auxiliares sobre window.dispatchEvent / addEventListener,
 * para que os componentes não lidem com a API de eventos diretamente.
 */

/**
 * Registra um callback chamado a cada prato adicionado pelo Cardápio.
 * Retorna a função de cancelamento (para o cleanup do useEffect).
 */
export function aoAdicionarItem(callback) {
  const handler = (evento) => callback(evento.detail.prato);
  window.addEventListener(EVENTOS.ITEM_ADICIONADO, handler);
  return () => window.removeEventListener(EVENTOS.ITEM_ADICIONADO, handler);
}

/** Registra um callback para quando alguém pedir o estado atual do pedido. */
export function aoSolicitarEstado(callback) {
  window.addEventListener(EVENTOS.PEDIDO_SOLICITAR_ESTADO, callback);
  return () => window.removeEventListener(EVENTOS.PEDIDO_SOLICITAR_ESTADO, callback);
}

/** Publica o estado atual do pedido para quem estiver ouvindo (Cardápio, Container...). */
export function publicarPedidoAtualizado(resumo) {
  window.dispatchEvent(new CustomEvent(EVENTOS.PEDIDO_ATUALIZADO, { detail: resumo }));
}

/**
 * Simula o Cardápio adicionando um item. Usado apenas na página standalone
 * do Micro Pedido, para testá-lo sem o outro micro.
 */
export function simularItemAdicionado(prato) {
  window.dispatchEvent(new CustomEvent(EVENTOS.ITEM_ADICIONADO, { detail: { prato } }));
}
