// ─────────────────────────────────────────────────────────
// Application Constants
// ─────────────────────────────────────────────────────────

export const APP_NAME = 'Achadou'
export const APP_DESCRIPTION = 'Curadoria inteligente de produtos e ofertas'
export const DEFAULT_CURRENCY = 'BRL'
export const DEFAULT_LOCALE = 'pt-BR'
export const DEFAULT_PAGE_SIZE = 24
export const MAX_PAGE_SIZE = 100
export const PRICE_SNAPSHOT_INTERVAL_HOURS = 6
export const SYNC_BATCH_SIZE = 50
export const REDIRECT_ROUTE_PREFIX = '/go'
export const SUPPORTED_MARKETPLACES = ['mercadolivre', 'amazon', 'shopee', 'magalu'] as const
export type SupportedMarketplace = (typeof SUPPORTED_MARKETPLACES)[number]
