import type { NextConfig } from 'next'

const config: NextConfig = {
    transpilePackages: [
        '@vitrio/api',
        '@vitrio/db',
        '@vitrio/contracts',
        '@vitrio/validation',
        '@vitrio/seo',
        '@vitrio/analytics',
        '@vitrio/ui',
        '@vitrio/shared',
        '@vitrio/config',
        '@vitrio/core',
    ],
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: '**.mercadolibre.com' },
            { protocol: 'https', hostname: '**.mlstatic.com' },
            { protocol: 'https', hostname: 'http2.mlstatic.com' },
        ],
    },
}

export default config
