import Head from 'next/head';
import '../src/styles/globals.css';

// Favicon em SVG inline (emoji), evitando um arquivo extra em /public.
const FAVICON =
  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍽️</text></svg>";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={FAVICON} />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
