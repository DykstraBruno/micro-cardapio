import { useEffect, useState } from 'react';

/**
 * Retorna true somente depois que o componente montou no navegador.
 * Usado para renderizar os micros apenas no cliente, onde ficam os
 * eventos de `window` que eles usam para se comunicar.
 */
export function useIsClient() {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => setIsClient(true), []);
  return isClient;
}
