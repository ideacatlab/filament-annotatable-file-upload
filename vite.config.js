import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        lib: {
            entry: {
                'annotatable-file-upload': path.resolve(__dirname, 'resources/js/annotatable-file-upload.js'),
            },
            formats: ['es'],
            fileName: (format, entryName) => `${entryName}.js`,
        },
        cssCodeSplit: false,
        rollupOptions: {
            // Only externalize Alpine.js as it's provided by Filament core
            external: [
                'alpinejs',
            ],
            output: {
                globals: {
                    alpinejs: 'Alpine',
                },
                // Ensure CSS has consistent name
                assetFileNames: 'annotatable-file-upload.[ext]',
            },
        },
        sourcemap: true,
        minify: 'esbuild',
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'resources'),
        },
    },
});
