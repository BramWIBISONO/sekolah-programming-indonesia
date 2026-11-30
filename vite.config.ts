import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],

    base: process.env.VERCEL
      ? "/"
      : "/sekolah-programming-indonesia/",

    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          roborush3d: path.resolve(__dirname, 'spi_codeverse_3d_roborush_the_robot_adventure.html'),
        },
      },
    },

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "."),
      },
    },

    server: {
      fs: {
        deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/asset-originals/**', '**/*[Rr][Ee][Pp][Oo][Rr][Tt]*.pdf', '**/Management_SPI*.xlsx'],
      },
      hmr: process.env.DISABLE_HMR !== "true",
      watch: process.env.DISABLE_HMR === "true" ? null : {
        ignored: ['**/*.mp4', '**/*.xlsx', '**/*.mkv', '**/*.avi', '**/.git/**'],
      },
      proxy: {
        "/api": "http://localhost:3001",
        "/uploads": "http://localhost:3001",
      },
    },
  };
});

