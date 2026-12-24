import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2020",
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react-vendor",
              test: /node_modules\/(react|react-dom|scheduler|zustand)\//,
              priority: 30,
            },
            {
              name: "three-core",
              test: /node_modules\/three\//,
              priority: 25,
            },
            {
              name: "r3f-ecosystem",
              test: /node_modules\/(@react-three|three-stdlib|postprocessing|troika|maath|camera-controls|three-mesh-bvh)\//,
              priority: 20,
            },
            {
              name: "spring-vendor",
              test: /node_modules\/@react-spring\//,
              priority: 15,
            },
          ],
        },
      },
    },
  },
});
