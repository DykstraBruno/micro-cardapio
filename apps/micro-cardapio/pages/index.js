import Head from 'next/head';
import { useEffect, useState } from 'react';
import Cardapio from '../src/components/Cardapio';
import { EVENTOS } from '../src/events/contrato';

/**
 * Página de desenvolvimento do Micro Cardápio (modo standalone, porta 3001).
 *
 * Serve para testar o micro isoladamente, sem o container: renderiza o
 * <Cardapio /> e mostra um log dos eventos que ele dispara.
 */
export default function CardapioStandalone() {
  const [log, setLog] = useState([]);

  // Escuta o evento que o Cardápio dispara para provar que ele funciona.
  useEffect(() => {
    const handler = (e) => {
      const hora = new Date().toLocaleTimeString('pt-BR');
      setLog((atual) => [`${hora} → ${e.detail.prato.nome}`, ...atual].slice(0, 5));
    };
    window.addEventListener(EVENTOS.ITEM_ADICIONADO, handler);
    return () => window.removeEventListener(EVENTOS.ITEM_ADICIONADO, handler);
  }, []);

  return (
    <>
      <Head>
        <title>Micro Cardápio (standalone)</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="pagina">
        <p className="aviso">
          Modo standalone do <strong>Micro Cardápio</strong>. Os eventos disparados aparecem abaixo.
        </p>

        <Cardapio />

        <aside className="log">
          <h3>Eventos “{EVENTOS.ITEM_ADICIONADO}”</h3>
          {log.length === 0 ? <p>Nenhum ainda. Clique em “Adicionar ao pedido”.</p> : null}
          <ul>
            {log.map((linha, i) => (
              <li key={i}>{linha}</li>
            ))}
          </ul>
        </aside>
      </main>

      <style jsx>{`
        .pagina {
          max-width: 1100px;
          margin: 0 auto;
          padding: 1.5rem 1rem 3rem;
        }
        .aviso {
          padding: 0.75rem 1rem;
          background: #fff7ed;
          border: 1px dashed #fdba74;
          border-radius: 10px;
        }
        .log {
          margin-top: 2rem;
          padding: 1rem;
          background: #1f2937;
          color: #e5e7eb;
          border-radius: 10px;
          font-family: ui-monospace, monospace;
          font-size: 0.85rem;
        }
        .log h3 {
          margin-top: 0;
        }
      `}</style>
    </>
  );
}
