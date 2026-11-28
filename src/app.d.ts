/// <reference types="vite/client" />

declare global {
  namespace App {}

  interface ImportMetaEnv {
    readonly VITE_BASE_PATH?: string;
  }
}

export {};
