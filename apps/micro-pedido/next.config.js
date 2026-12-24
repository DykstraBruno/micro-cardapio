/**
 * Configuração do Micro Pedido.
 *
 * Também é um REMOTE do Module Federation: expõe o componente <Pedido />
 * através do arquivo `remoteEntry.js`, consumido pela Container App.
 */
const NextFederationPlugin = require('@module-federation/nextjs-mf');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  webpack(config) {
    config.plugins.push(
      new NextFederationPlugin({
        // Nome global do container remoto (usado pelo host em "pedido@url").
        name: 'pedido',
        filename: 'static/chunks/remoteEntry.js',
        exposes: {
          './Pedido': './src/components/Pedido/index.js',
        },
        // react, react-dom, next e styled-jsx são singletons por padrão no plugin.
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
