/// <reference types="vite/client" />

/** Counted from the real FlumeKit files by scripts/token-use.ts. */
declare module "virtual:token-use" {
  const use: { total: number; light: string[]; dark: string[]; corner: string[] };
  export default use;
}
