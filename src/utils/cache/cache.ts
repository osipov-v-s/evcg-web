
export type CacheEntry<T> = {
    value: T
    expiresAt: number | null // null - never expires
}

const store = new Map<string, CacheEntry<unknown>>()

export const getCache = <T>(key: string): CacheEntry<T> | null => {
    return (store.get(key) as CacheEntry<T> ?? null)
}
export const setCache = <T>(key: string, value: T, ttlMs: number | null): void => {
    store.set(key, {
        value: value,
        expiresAt: ttlMs === null ? null : Date.now() + ttlMs
    })
}
export const removeCache = (key: string) : void => {
    store.delete(key)
}
export const isCacheValid = <T>(entry: CacheEntry<T | null>): entry is CacheEntry<T> => {
    if (!entry) return false
    if (entry.expiresAt === null) return true
    return entry.expiresAt > Date.now()
}