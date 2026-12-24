import { useEffect, useState } from 'react';
import { EVENTOS } from '../events/contrato';

/**
 * O container também pode "ouvir" a conversa entre os micros.
 * Aqui ele acompanha "pedido:atualizado" para mostrar a contagem no cabeçalho.
 */
export function useTotalItens() {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const handler = (evento) => setTotal(evento.detail.totalItens);
    window.addEventListener(EVENTOS.PEDIDO_ATUALIZADO, handler);
    return () => window.removeEventListener(EVENTOS.PEDIDO_ATUALIZADO, handler);
  }, []);

  return total;
}
