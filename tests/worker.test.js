import { afterEach, describe, expect, it, vi } from 'vitest'
import worker from '../signal-v-noise-worker/src/worker.js'

const ORIGIN = 'https://bnjmnrsh-projs.github.io'
const URL_HOME = 'https://worker.example/?section=home'

const get = (origin = ORIGIN) => new Request(URL_HOME, { headers: { origin } })

const stub = (body, status = 200) => {
  const put = vi.fn().mockResolvedValue()
  const fetch = vi.fn(
    async () => new Response(JSON.stringify(body), { status })
  )
  vi.stubGlobal('caches', { default: { match: async () => undefined, put } })
  vi.stubGlobal('fetch', fetch)
  vi.spyOn(console, 'log').mockImplementation(() => {})
  vi.spyOn(console, 'error').mockImplementation(() => {})
  return { put, fetch }
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('worker', () => {
  it('rejects origins that are not safelisted without calling the API', async () => {
    const { fetch } = stub({ status: 'OK' })
    const res = await worker.fetch(get('https://example.com'), {}, {})
    expect(res.status).toBe(403)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('caches successful responses', async () => {
    const { put } = stub({ status: 'OK', results: [] })
    const res = await worker.fetch(get(), {}, {})
    expect(put).toHaveBeenCalledTimes(1)
    expect(res.headers.get('Cache-Control')).toBe('public, max-age=900')
    expect((await res.json()).top_stories.status).toBe('OK')
  })

  it('never caches a rate limit response', async () => {
    const { put } = stub({ fault: { faultstring: 'Quota exceeded' } }, 429)
    const res = await worker.fetch(get(), {}, {})
    expect(put).not.toHaveBeenCalled()
    expect(res.headers.get('Cache-Control')).toBe('no-store')
    expect((await res.json()).top_stories).toEqual({
      status: 429,
      status_message: 'Quota exceeded'
    })
  })
})
