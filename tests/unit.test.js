import { describe, expect, it, vi } from 'vitest'
import { debounce, hasArticles, throttle } from '../src/js/_helpers.js'
import { fInvalidRequest } from '../signal-v-noise-worker/src/_invalid_requests.js'
import { assembleURL } from '../signal-v-noise-worker/src/_assemble_url.js'
import { fCollateResponses } from '../signal-v-noise-worker/src/_collate_responses.js'

describe('worker helpers', () => {
  it('fInvalidRequest honours custom HTTP status and message', async () => {
    const res = fInvalidRequest(403, 'Forbidden.')
    expect(res.status).toBe(403)
    expect(res.statusText).toBe('Forbidden.')
    expect(await res.text()).toBe('Forbidden.')
  })

  it('fInvalidRequest defaults to 400 Invalid Request.', async () => {
    const res = fInvalidRequest()
    expect(res.status).toBe(400)
    expect(await res.text()).toBe('Invalid Request.')
  })

  it('assembleURL builds NYT section URL from searchParams and env', () => {
    const params = new URLSearchParams('section=technology')
    const url = assembleURL(
      'https://api.nytimes.com/svc/topstories/v2/',
      params,
      { NYT_API_KEY: 'test-key' }
    )
    expect(url).toBe(
      'https://api.nytimes.com/svc/topstories/v2/technology.json?api-key=test-key'
    )
  })

  it('fCollateResponses collates valid JSON and captures parse errors', () => {
    const collated = fCollateResponses(
      [JSON.stringify({ status: 'OK' }), 'not-json'],
      [
        ['top_stories', 'https://example.com/1'],
        ['fallback', 'https://example.com/2']
      ]
    )
    expect(collated.top_stories).toEqual({ status: 'OK' })
    expect(collated.fallback.error).toContain('Error collating:')
  })
})

describe('frontend helpers', () => {
  it('hasArticles accepts a list with articles in it', () => {
    expect(hasArticles({ top_stories: { results: [{}] } })).toBe(true)
  })

  it.each([
    // What the API sends for a section it no longer fills
    [{ top_stories: { status: 'OK', num_results: 0, results: null } }],
    [{ top_stories: { status: 'OK', results: [] } }],
    [{ top_stories: { status: 429 } }],
    [{}],
    [null]
  ])('hasArticles rejects %j', (data) => {
    expect(hasArticles(data)).toBe(false)
  })

  it('debounce invokes callback after wait period', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const debounced = debounce(fn, 100)
    debounced('a')
    debounced('b')
    expect(fn).not.toHaveBeenCalled()
    vi.advanceTimersByTime(100)
    expect(fn).toHaveBeenCalledTimes(1)
    expect(fn).toHaveBeenCalledWith('b')
    vi.useRealTimers()
  })

  it('throttle invokes immediately and queues trailing call', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const throttled = throttle(fn, 100)
    throttled('first')
    throttled('second')
    expect(fn).toHaveBeenCalledTimes(1)
    expect(fn).toHaveBeenCalledWith('first')
    vi.advanceTimersByTime(100)
    expect(fn).toHaveBeenCalledTimes(2)
    expect(fn).toHaveBeenCalledWith('second')
    vi.useRealTimers()
  })
})
