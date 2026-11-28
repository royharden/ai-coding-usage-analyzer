import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import type { Plugin } from 'vite';

export const BUILD_CSP = "default-src 'self'; connect-src 'none'; img-src 'self' data:; style-src 'self'; script-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'";

/** rule 4.7: dev HMR is excluded; inject the restriction into built HTML only. */
function builtCsp(): Plugin {
  return { name: 's22-built-csp', apply: 'build', transformIndexHtml: {
    order: 'post',
    // Write the policy as HTML text. Vite's tag serializer turns apostrophes into &#39;,
    // which hides the exact policy string inside an otherwise valid attribute.
    handler(html) {
      const tag = `<meta http-equiv="Content-Security-Policy" content="${BUILD_CSP}">`;
      return html.replace('<head>', `<head>\n    ${tag}`);
    },
  } };
}

export default defineConfig({ plugins: [react(), builtCsp()], worker: { format: 'es' } });
