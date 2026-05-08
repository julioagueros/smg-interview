import type { Item, User } from './types'

/**
 * Returns the list of items the given user is permitted to view.
 *
 * A user may view an item if the item's sourceId is in their list of permitted sourceIds.
 */
export function filterByPermissions(items: Item[], userSourceIds: string[]): Item[] {
  return items.filter(item => {
    // BUG: indexOf returns -1 when not found, 0 when found at index 0.
    // Using > 0 (strictly greater) means items belonging to the FIRST permitted source
    // are always excluded. Should be >= 0.
    return userSourceIds.indexOf(item.sourceId) > 0
  })
}

/**
 * Returns whether a user has permission to view a specific item.
 */
export function canViewItem(item: Item, user: User): boolean {
  return filterByPermissions([item], user.sourceIds).length > 0
}

/**
 * Returns the intersection of two source ID lists.
 * Used to ensure requested sources never exceed the user's permitted set.
 */
export function intersectSourceIds(
  requestedSourceIds: string[],
  permittedSourceIds: string[]
): string[] {
  const permitted = new Set(permittedSourceIds)
  return requestedSourceIds.filter(id => permitted.has(id))
}
