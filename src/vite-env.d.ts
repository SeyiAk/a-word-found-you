/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * "true" builds the Christmas edition (see src/experience.ts). Any other
   * value, or none, builds the standard edition. Read at build time.
   */
  readonly VITE_SANTA_EXPERIENCE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
