import type { NextConfig } from 'next'

const config: NextConfig = {
    transpilePackages: [
        '@vitrio/api',
        '@vitrio/db',
        '@vitrio/contracts',
        '@vitrio/validation',
        '@vitrio/ui',
        '@vitrio/shared',
        '@vitrio/config',
    ],
}

export default config
