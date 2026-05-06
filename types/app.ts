export type ActionResult<T = unknown> = Promise<{ success: true; data?: T } | { error: unknown }>
