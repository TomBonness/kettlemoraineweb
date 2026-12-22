import { productCatalog, routes, type ProductId } from '../content/catalog'

export type RouteId = 'home' | ProductId | 'pending' | 'not-found'

export function resolveRoute(pathname: string): RouteId {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === routes.home) return 'home'
  if (path === routes.pending) return 'pending'
  return productCatalog.find((product) => product.path === path)?.id ?? 'not-found'
}
