import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react';
import { aoAdicionarItem, aoSolicitarEstado, publicarPedidoAtualizado } from '../events/pedidoEvents';

/* ---------- Estado do pedido (reducer puro, fácil de testar) ---------- */

const ACOES = {
  ADICIONAR: 'adicionar',
  ALTERAR_QUANTIDADE: 'alterar_quantidade',
  REMOVER: 'remover',
  LIMPAR: 'limpar',
};

function pedidoReducer(itens, acao) {
  switch (acao.type) {
    case ACOES.ADICIONAR: {
      const existente = itens.find((item) => item.id === acao.prato.id);
      if (existente) {
        return itens.map((item) =>
          item.id === acao.prato.id ? { ...item, quantidade: item.quantidade + 1 } : item,
        );
      }
      return [...itens, { ...acao.prato, quantidade: 1 }];
    }
    case ACOES.ALTERAR_QUANTIDADE:
      return itens
        .map((item) =>
          item.id === acao.id ? { ...item, quantidade: item.quantidade + acao.delta } : item,
        )
        .filter((item) => item.quantidade > 0); // quantidade 0 = remove o item
    case ACOES.REMOVER:
      return itens.filter((item) => item.id !== acao.id);
    case ACOES.LIMPAR:
      return [];
    default:
      return itens;
  }
}

/* ---------- Hook ---------- */

/**
 * Mantém a lista de itens do pedido e faz a ponte com os eventos globais:
 *  - ESCUTA "cardapio:item-adicionado" para incluir pratos;
 *  - PUBLICA "pedido:atualizado" sempre que a lista muda;
 *  - RESPONDE "pedido:solicitar-estado" reenviando o estado atual.
 */
export function usePedido() {
  const [itens, dispatch] = useReducer(pedidoReducer, []);

  const resumo = useMemo(
    () => ({
      itens,
      totalItens: itens.reduce((soma, item) => soma + item.quantidade, 0),
      valorTotal: itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0),
    }),
    [itens],
  );

  // Guarda o resumo mais recente numa ref para responder pedidos de estado
  // sem precisar re-registrar o listener a cada mudança.
  const resumoRef = useRef(resumo);
  resumoRef.current = resumo;

  // Ouve os eventos vindos de fora (registrado uma única vez).
  useEffect(() => {
    const cancelarAdicao = aoAdicionarItem((prato) => dispatch({ type: ACOES.ADICIONAR, prato }));
    const cancelarSolicitacao = aoSolicitarEstado(() => publicarPedidoAtualizado(resumoRef.current));
    return () => {
      cancelarAdicao();
      cancelarSolicitacao();
    };
  }, []);

  // Publica o novo estado sempre que os itens mudam.
  useEffect(() => {
    publicarPedidoAtualizado(resumo);
  }, [resumo]);

  return {
    ...resumo,
    aumentar: useCallback((id) => dispatch({ type: ACOES.ALTERAR_QUANTIDADE, id, delta: 1 }), []),
    diminuir: useCallback((id) => dispatch({ type: ACOES.ALTERAR_QUANTIDADE, id, delta: -1 }), []),
    remover: useCallback((id) => dispatch({ type: ACOES.REMOVER, id }), []),
    limpar: useCallback(() => dispatch({ type: ACOES.LIMPAR }), []),
  };
}
