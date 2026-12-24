import { Component, Suspense } from 'react';

/**
 * Captura erros de carregamento de um micro (ex.: servidor do micro
 * desligado) para que a falha de um não derrube a aplicação inteira.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { erro: null };
  }

  static getDerivedStateFromError(erro) {
    return { erro };
  }

  componentDidCatch(erro) {
    console.error(`[container] Falha ao carregar o micro "${this.props.nome}":`, erro);
  }

  render() {
    if (this.state.erro) {
      return (
        <div className="falha" role="alert">
          <strong>Não foi possível carregar “{this.props.nome}”.</strong>
          <p>Verifique se o micro está rodando e recarregue a página.</p>
          <style jsx>{`
            .falha {
              padding: 1rem;
              border: 1px solid #fecaca;
              border-radius: 12px;
              background: #fef2f2;
              color: #991b1b;
            }
            .falha p {
              margin: 0.25rem 0 0;
            }
          `}</style>
        </div>
      );
    }
    return this.props.children;
  }
}

/** Placeholder exibido enquanto o remoteEntry/chunk do micro é baixado. */
function Carregando({ nome }) {
  return (
    <div className="carregando" aria-busy="true">
      Carregando {nome}…
      <style jsx>{`
        .carregando {
          padding: 2rem 1rem;
          text-align: center;
          color: #78716c;
          border: 1px dashed #d6d3d1;
          border-radius: 12px;
          animation: pulsar 1.2s ease-in-out infinite;
        }
        @keyframes pulsar {
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );
}

/**
 * Envolve um componente remoto (React.lazy) com Suspense + ErrorBoundary.
 *
 * @param {object} props
 * @param {string} props.nome  Nome amigável do micro, usado nas mensagens.
 */
export default function RemoteBoundary({ nome, children }) {
  return (
    <ErrorBoundary nome={nome}>
      <Suspense fallback={<Carregando nome={nome} />}>{children}</Suspense>
    </ErrorBoundary>
  );
}
