import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://joaquinandresarquitectos.es',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
