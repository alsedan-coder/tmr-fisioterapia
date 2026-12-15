// @ts-check
import { defineConfig } from 'astro/config';

// Site estático. O endereço final entra aqui quando o domínio estiver ligado.
export default defineConfig({
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
});
