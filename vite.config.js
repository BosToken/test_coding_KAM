import { defineConfig, loadEnv } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  const isFrontendDocker = env.IS_FRONTEND_DOCKER === "true";
  const isBackendDocker = env.IS_BACKEND_DOCKER === "true";

  let backendTarget;
  if (!isFrontendDocker && !isBackendDocker) {
    // FE Local - BE Local
    backendTarget = "http://127.0.0.1:8080";
  } else if (isFrontendDocker && !isBackendDocker) {
    // FE Docker - BE Local
    backendTarget = "http://host.docker.internal:8080";
  } else if (!isFrontendDocker && isBackendDocker) {
    // FE Local - BE Docker (backend expose 8080 ke host)
    backendTarget = "http://127.0.0.1:8080";
  } else {
    // FE Docker - BE Docker
    backendTarget = "http://host.docker.internal:8080";
  }

  return {
    plugins: [
      react(),
      babel({
        presets: [reactCompilerPreset()],
      }),
    ],

    server: {
      host: "0.0.0.0",
      port: 5173,

      proxy: {
        "/test-api": {
          target: backendTarget,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/test-api/, ""),
        },
      },
    },
  };
});