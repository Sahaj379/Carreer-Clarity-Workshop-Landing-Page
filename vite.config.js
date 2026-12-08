import { defineConfig } from 'vite';
import handler from './api/register.js';
function localRegistration() {
  const mount = (server) => { server.middlewares.use('/api/register', (req, res) => {
    let raw = '';
    req.on('data', chunk => { raw += chunk; });
    req.on('end', () => { req.body = raw; const reply = { status(code) { res.statusCode = code; return this; }, json(data) { res.setHeader('Content-Type','application/json'); res.end(JSON.stringify(data)); } }; handler(req, reply); });
  }); };
  return { name: 'local-registration', configureServer: mount, configurePreviewServer: mount };
}
export default defineConfig({plugins:[localRegistration()]});
