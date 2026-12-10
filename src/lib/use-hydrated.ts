"use client";

import { useEffect, useState } from "react";

// O carrinho vem do localStorage: só mostra depois de montar no cliente
// para não divergir do HTML gerado no servidor.
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
