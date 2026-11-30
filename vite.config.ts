import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import deploymentHealthHandler from './api/deployment-health.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'deployment-health-api',
      configureServer(server) {
        server.middlewares.use('/api/deployment-health', (request, response, next) => {
          void deploymentHealthHandler(request, response).catch(next)
        })
      },
    },
  ],
})
