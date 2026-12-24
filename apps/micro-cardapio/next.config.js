/**
 * Configuração do Micro Cardápio.
 *
 * Este app é um REMOTE do Module Federation: ele publica um arquivo
 * `remoteEntry.js` que a Container App baixa em tempo de execução para
 * carregar o componente <Cardapio />.
 */
const NextFederationPlugin = require('@module-federation/nextjs-mf');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  webpack(config, { isServer }) {
    config.plugins.push(
      new NextFederationPlugin({
        // Nome global do container remoto (usado pelo host em "cardapio@url").
        name: 'cardapio',
        // Caminho do manifesto gerado. O plugin cria uma versão para o
        // navegador (static/chunks) e outra para o servidor (static/ssr).
        filename: 'static/chunks/remoteEntry.js',
        // Módulos que este micro disponibiliza para outras aplicações.
        exposes: {
          './Cardapio': './src/components/Cardapio/index.js',
        },
        // react, react-dom, next e styled-jsx já são compartilhados como
        // singletons pelo plugin, então não é preciso declará-los aqui.
        shared: {},
        extraOptions: {
          // Não expõe as páginas do Next automaticamente, só o que está em "exposes".
          exposePages: false,
        },
      }),
    );

    return config;
  },
};

module.exports = nextConfig;
