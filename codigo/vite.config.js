import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Código do site closetrenault.com.
// - Para ver no computador antes de publicar:  npm run dev   (abre em http://localhost:5188)
//   As fotos, data.js e pagina_inicial.js vêm da pasta de cima (a raiz do site).
// - Para publicar uma mudança no visual:  python montar_site.py  (na pasta codigo)
export default defineConfig({
  plugins: [react()],
  publicDir: '..',
  server: { port: 5188, strictPort: true },
  build: { outDir: 'dist', emptyOutDir: true, copyPublicDir: false },
})
