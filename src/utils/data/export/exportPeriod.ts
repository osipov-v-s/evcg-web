export const today = new Date().toISOString().slice(0, 10)
export const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
