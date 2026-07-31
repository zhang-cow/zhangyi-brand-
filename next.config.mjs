/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 静态导出：产物是纯 HTML/CSS/JS，可托管在 GitHub Pages 等静态主机
  output: "export",
  images: {
    // 静态导出没有服务端，关掉 Next 的图片优化接口
    unoptimized: true,
  },
  // 每个路由输出成 目录/index.html，静态主机路由更稳
  trailingSlash: true,
};

export default nextConfig;
