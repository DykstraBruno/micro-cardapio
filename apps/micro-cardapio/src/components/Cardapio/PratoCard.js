import { useEffect, useRef, useState } from 'react';
import { formatarPreco } from '../../utils/formatarPreco';

/** Tempo (ms) que o botão fica no estado "Adicionado!" após o clique. */
const TEMPO_FEEDBACK = 1200;

/**
 * Card de um prato: emoji, nome, descrição, preço e botão de adicionar.
 *
 * @param {object}   props
 * @param {object}   props.prato        Dados do prato.
 * @param {number}   props.quantidade   Quantas unidades já estão no pedido.
 * @param {Function} props.onAdicionar  Chamado com o prato ao clicar no botão.
 */
export default function PratoCard({ prato, quantidade = 0, onAdicionar }) {
  const [adicionado, setAdicionado] = useState(false);
  const timer = useRef(null);

  // Limpa o timer se o card for desmontado durante o feedback.
  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = () => {
    onAdicionar(prato);
    setAdicionado(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdicionado(false), TEMPO_FEEDBACK);
  };

  return (
    <article className="card">
      <div className="emoji" aria-hidden="true">
        {prato.emoji}
      </div>

      <div className="conteudo">
        <header className="topo">
          <h3 className="nome">{prato.nome}</h3>
          {quantidade > 0 && (
            <span className="badge" aria-label={`${quantidade} no pedido`}>
              {quantidade}× no pedido
            </span>
          )}
        </header>
        <p className="descricao">{prato.descricao}</p>

        <footer className="rodape">
          <strong className="preco">{formatarPreco(prato.preco)}</strong>
          <button
            type="button"
            className={`botao ${adicionado ? 'botao--ok' : ''}`}
            onClick={handleClick}
            aria-label={`Adicionar ${prato.nome} ao pedido`}
          >
            {adicionado ? '✓ Adicionado!' : 'Adicionar ao pedido'}
          </button>
        </footer>
      </div>

      {/* styled-jsx: CSS com escopo no componente, funciona também quando
          o componente é carregado via Module Federation dentro do container. */}
      <style jsx>{`
        .card {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          background: #fff;
          border: 1px solid #ece7df;
          border-radius: 14px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
          transition: box-shadow 0.2s, transform 0.2s;
        }
        .card:hover {
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
          transform: translateY(-2px);
        }
        .emoji {
          flex: 0 0 64px;
          height: 64px;
          display: grid;
          place-items: center;
          font-size: 2.2rem;
          background: #fff4e6;
          border-radius: 12px;
        }
        .conteudo {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .topo {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem;
        }
        .nome {
          margin: 0;
          font-size: 1.05rem;
        }
        .badge {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.15rem 0.5rem;
          border-radius: 999px;
          background: #e7f6ec;
          color: #1d7a3d;
        }
        .descricao {
          margin: 0.35rem 0 0.75rem;
          font-size: 0.9rem;
          color: #666;
          line-height: 1.4;
        }
        .rodape {
          margin-top: auto;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }
        .preco {
          font-size: 1.05rem;
          color: #c2410c;
        }
        .botao {
          border: 0;
          border-radius: 10px;
          padding: 0.6rem 1rem;
          font: inherit;
          font-weight: 600;
          font-size: 0.9rem;
          color: #fff;
          background: #ea580c;
          cursor: pointer;
          transition: background 0.2s;
        }
        .botao:hover {
          background: #c2410c;
        }
        .botao:focus-visible {
          outline: 3px solid #fdba74;
          outline-offset: 2px;
        }
        .botao--ok,
        .botao--ok:hover {
          background: #16a34a;
        }

        /* Celulares: emoji menor e botão ocupando a largura toda. */
        @media (max-width: 480px) {
          .emoji {
            flex-basis: 48px;
            height: 48px;
            font-size: 1.7rem;
          }
          .botao {
            width: 100%;
            padding: 0.75rem;
          }
        }
      `}</style>
    </article>
  );
}
