import { useTotalItens } from '../hooks/useTotalItens';

/** Cabeçalho da aplicação, com o contador de itens do pedido. */
export default function Header() {
  const totalItens = useTotalItens();

  return (
    <header className="header">
      <div className="conteudo">
        <h1 className="marca">
          <span aria-hidden="true">🍽️</span> Sabor Distribuído
        </h1>

        {/* Em telas pequenas o pedido fica abaixo do cardápio: o link leva até ele. */}
        <a className="carrinho" href="#secao-pedido" aria-label={`Ver pedido, ${totalItens} itens`}>
          🛒 <span className="contador">{totalItens}</span>
        </a>
      </div>

      <style jsx>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 10;
          background: #1c1917;
          color: #fff;
        }
        .conteudo {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0.9rem 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .marca {
          margin: 0;
          font-size: 1.25rem;
        }
        .carrinho {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.4rem 0.8rem;
          border-radius: 999px;
          background: #292524;
          color: #fff;
          text-decoration: none;
          font-size: 1.1rem;
        }
        .contador {
          min-width: 1.5rem;
          padding: 0 0.4rem;
          border-radius: 999px;
          background: #ea580c;
          font-size: 0.85rem;
          font-weight: 700;
          text-align: center;
        }
        @media (max-width: 400px) {
          .marca {
            font-size: 1.05rem;
          }
        }
      `}</style>
    </header>
  );
}
