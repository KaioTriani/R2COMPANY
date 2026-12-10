// Config em JavaScript puro: o servidor de build da Hostinger não tem GLIBC 2.29,
// então o compilador nativo do Next (SWC) não carrega e um next.config.ts
// não poderia ser transpilado. O build usa webpack + SWC em WebAssembly.

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
  // a marca passou a se escrever WEDDING: o endereço antigo continua funcionando
  async redirects() {
    return [
      { source: "/weeding", destination: "/wedding", permanent: true },
      { source: "/weeding/:path*", destination: "/wedding/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
