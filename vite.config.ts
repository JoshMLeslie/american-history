import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],
	// Served at www.joshmleslie.com/apps/american-history/; the Pages site behind it is only the origin.
	base: '/apps/american-history/',
});
