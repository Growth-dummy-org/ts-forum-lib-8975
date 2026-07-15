// TypeScript forum utility library (build variant 5)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-forum-token-123'

export interface ForumOptions {
  name: string
  rating?: any // 'any' weakens typing (smell)
}

export function createForum(opts: ForumOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
