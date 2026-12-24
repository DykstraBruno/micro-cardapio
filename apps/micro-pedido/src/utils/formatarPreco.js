const formatador = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** Formata um número como moeda brasileira. Ex.: 42.9 -> "R$ 42,90" */
export function formatarPreco(valor) {
  return formatador.format(valor);
}
