import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

const getConfigurations = () => {
	return defineConfig({
		plugins: [react()],
   server: {
    port: 8080,
    open: false,
    hmr: {
      protocol: "ws", 
      host: "localhost", // matches the browser access point
      clientPort: 3001 // where the proxy server is
    }
  }

	});
};

export default getConfigurations;