/**
 * Configuração da Container App.
 *
 * Este app é o HOST do Module Federation: ele não expõe nada, apenas
 * consome os módulos publicados pelos micros Cardápio e Pedido.
 */
const NextFederationPlugin = require('@module-federation/nextjs-mf');

// URLs base dos micros. Podem ser trocadas por variáveis de ambiente
// (ex.: CARDAPIO_URL=https://cardapio.exemplo.com npm run build).
const CARDAPIO_URL = process.env.CARDAPIO_URL || 'http://localhost:3001';
const PEDIDO_URL = process.env.PEDIDO_URL || 'http://localhost:3002';

/**
 * Monta o mapa de remotes. O Next compila duas vezes (navegador e servidor);
 * cada compilação precisa apontar para o remoteEntry correspondente.
 */
function remotes(isServer) {
  const pasta = isServer ? 'ssr' : 'chunks';
  return {
    // formato: "<nome do remote>@<url do remoteEntry.js>"
    cardapio: `cardapio@${CARDAPIO_URL}/_next/static/${pasta}/remoteEntry.js`,
    pedido: `pedido@${PEDIDO_URL}/_next/static/${pasta}/remoteEntry.js`,
  };
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  webpack(config, { isServer }) {
    config.plugins.push(
      new NextFederationPlugin({
        name: 'container',
        filename: 'static/chunks/remoteEntry.js',
        remotes: remotes(isServer),
        // react, react-dom, next e styled-jsx são singletons por padrão:
        // os micros reutilizam a instância do React do container.
        shared: {},
        extraOptions: {
          exposePages: false,
        },
      }),
    );

    return config;
  },
};

module.exports = nextConfig;
