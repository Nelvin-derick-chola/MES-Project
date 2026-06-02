import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // ✅ MORE SPECIFIC RULES FIRST (important!)
      
      // 1. Tracking API proxy (most specific - put first)
      '/api/tracking': {
        target: 'https://www.mercury.co.zm',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api\/tracking/, '/mes/appcustomer'),
        configure: (proxy, _options) => {
          proxy.on('error', (err, _req, _res) => {
            console.log('Tracking proxy error', err);
          });
          proxy.on('proxyRes', (proxyRes, req, _res) => {
            console.log('Tracking Response:', proxyRes.statusCode, req.url);
          });
        },
      },

      // 2. MES API proxy (specific paths)
      '/mes-api': {
        target: 'http://116.202.29.37',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => {
          if (path.includes('/trackshipment')) {
            return path.replace(/^\/mes-api/, '/mes1sep/appcustomer');
          }
          return path.replace(/^\/mes-api/, '/mes1sep/app');
        },
        configure: (proxy, _options) => {
          proxy.on('error', (err, _req, _res) => {
            console.log('MES API proxy error', err);
          });
          proxy.on('proxyRes', (proxyRes, req, _res) => {
            console.log('MES API Response:', proxyRes.statusCode, req.url);
          });
        },
      },

      // 3. Laravel API proxy (catch-all for /api/* - put LAST)
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        secure: false,
        configure: (proxy, _options) => {
          proxy.on('error', (err, _req, _res) => {
            console.log('Laravel API proxy error', err);
          });
          proxy.on('proxyRes', (proxyRes, req, _res) => {
            console.log('Laravel API Response:', proxyRes.statusCode, req.url);
          });
        },
      },
    },
  },
});



// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';

// export default defineConfig({
//   plugins: [react()],
//   server: {
//     port: 5173,
//     proxy: {
//       // ✅ Proxy all /api requests to admin Laravel backend
//       '/api': {
//         target: 'http://localhost:8000',
//         changeOrigin: true,
//         secure: false,
//       },
      
//       // ✅ MES API proxy for freight and other services
//       '/mes-api': {
//         target: 'http://116.202.29.37',
//         changeOrigin: true,
//         secure: false,
//         rewrite: (path) => {
//           // Check if it's a tracking request
//           if (path.includes('/trackshipment')) {
//             return path.replace(/^\/mes-api/, '/mes1sep/appcustomer');
//           }
//           // Default for other requests (including getcountrystatecity)
//           return path.replace(/^\/mes-api/, '/mes1sep/app');
//         },
//         // ✅ Add this to see what's happening
//         configure: (proxy, _options) => {
//           proxy.on('error', (err, _req, _res) => {
//             console.log('proxy error', err);
//           });
//           proxy.on('proxyReq', (proxyReq, req, _res) => {
//             console.log('Sending Request:', req.method, req.url);
//           });
//           proxy.on('proxyRes', (proxyRes, req, _res) => {
//             console.log('Received Response:', proxyRes.statusCode, req.url);
//           });
//         },
//       },
//     },
//   },
// });







