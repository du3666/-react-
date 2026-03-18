import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { visualizer } from "rollup-plugin-visualizer";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),
    visualizer({
      open: true, // 注意：打包后自动在浏览器打开分析报告
      filename: "stats.html", // 生成的分析报告文件名，默认在项目根目录
      gzipSize: true, // 收集并展示 gzip 压缩后的大小
      brotliSize: true, // 收集并展示 brotli 压缩后的大小
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 8001, //B端
    proxy: {
      "/api": {
        target: "http://localhost:3005",
        changeOrigin: true,
        secure: false,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        // 配置代码分割
        manualChunks: {
          // 将 React 相关库打入一个 chunk
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          // 将 Ant Design 相关库打入一个 chunk
          "antd-vendor": ["antd", "@ant-design/icons"],
          // 将图表库打入一个 chunk
          "charts-vendor": ["recharts"],
        },
      },
    },
  },
});
