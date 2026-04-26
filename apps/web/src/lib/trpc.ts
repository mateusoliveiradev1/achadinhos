// ─────────────────────────────────────────────────────────
// tRPC Client — Used in React components via hooks
// ─────────────────────────────────────────────────────────

import { createTRPCReact, type CreateTRPCReact } from '@trpc/react-query'
import type { AppRouter } from '@vitrio/api'

export const trpc: CreateTRPCReact<AppRouter, unknown> = createTRPCReact<AppRouter>()
