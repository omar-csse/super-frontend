import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv } from 'vite';

//
//

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    server: {
      port: Number(env.VITE_APP_PORT) || 5173,
    },
    resolve: {
      tsconfigPaths: true,
    },
    plugins: [

      //
      //

      tailwindcss(),
      reactRouter(),

      //
      //

      {
        name: 'ignore-wellknown',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url?.startsWith('/.well-known/')) {
              res.statusCode = 404;
              res.end();
              return;
            }

            next();
          });
        },
      },
    ],
  };
});