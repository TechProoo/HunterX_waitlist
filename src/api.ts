export type Role = 'renter' | 'agent'

const API_URL = import.meta.env.VITE_API_URL as string | undefined

/** An error with a message that is safe to show to the person. */
export class JoinError extends Error {}

/** Where the person came from, using links like ?from=ui-group */
const source = new URLSearchParams(window.location.search).get('from') ?? ''

async function post<T>(path: string, body: object): Promise<T> {
  let res: Response
  try {
    if (!API_URL) throw new Error('VITE_API_URL is not set')
    res = await fetch(API_URL + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(20_000),
    })
  } catch (e) {
    console.error(e)
    throw new JoinError('We couldn’t reach HunterX. Check your connection and try again.')
  }
  if (res.status === 400) throw new JoinError('Something in the form isn’t right. Check your WhatsApp number, then try again.')
  if (res.status === 429) throw new JoinError('Too many tries at once. Wait a minute, then try again.')
  if (!res.ok) throw new JoinError('Something went wrong on our side. Please try again.')
  return (await res.json()) as T
}

/** The token lets this person add answers after joining. There is none if they were already on the list. */
export const join = (entry: Record<string, string | boolean>) =>
  post<{ already: boolean; token?: string }>('/waitlist', { ...entry, source })

export const addAnswers = (token: string, answers: Record<string, string>) =>
  post<{ ok: boolean }>('/waitlist/answers', { token, ...answers })
