import { navigationSections } from './portfolio.js'

export const roomPaths = Object.fromEntries(
  navigationSections.map(({ id }) => [id, id === 'home' ? '/' : `/${id}`]),
)

export const roomIds = navigationSections.map(({ id }) => id)

export function getRoomId(pathname) {
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return navigationSections.find(({ id }) => roomPaths[id] === normalizedPath)?.id ?? null
}
