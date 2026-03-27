import { defineConfig } from "vite";
import laravel from 'laravel-vite-plugin';
import vue from '@inertiajs/vue3';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/js/app.js'],
            refresh: true,
        }),
        vue(),
        tailwindcss(),
    ],
});