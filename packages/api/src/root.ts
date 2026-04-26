import { router } from './trpc'
import { productRouter } from './routers/product'
import { catalogRouter, trackingRouter, collectionRouter, syncRouter } from './routers/catalog'

export const appRouter = router({
    product: productRouter,
    catalog: catalogRouter,
    tracking: trackingRouter,
    collection: collectionRouter,
    sync: syncRouter,
})

export type AppRouter = typeof appRouter
