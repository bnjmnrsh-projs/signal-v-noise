import { hasArticles, snitiz } from './_helpers'

/**
 * Create markup string for error reporting messages
 *
 * @param {object} err - Error object
 * @returns {void}
 */
export function buildErrorsUI(err) {
  const articlesEl = document.querySelector('#articles')
  console.warn(err)
  // The API answered, but has nothing in this section
  if (err?.top_stories?.status === 'OK' && !hasArticles(err)) {
    articlesEl.innerHTML = `
<li class="error-item">
  <div id="ohnos">
    <h3><span aria-hidden="true">⥀.⥀ <br/></span>Nothing here!</h3>
    <p>The New York Times has no stories in ${snitiz(err.top_stories.section || 'this section')} at the moment.</p>
  </div>
</li>`
    return
  }
  const topStoriesStatus =
    err?.top_stories?.status === 429
      ? `${err.top_stories.status} too many requests`
      : err?.top_stories?.status || ''
  const routeError = err?.top_stories?.error_message
    ? `Route not found: ${err.top_stories.error_message
        .split('/')
        .pop()
        .replace('.json', '')}`
    : ''
  const errorMarkup = `
<li class="error-item">
  <div id="ohnos">
    <h3><span aria-hidden="true">⥀.⥀ <br/></span>Oh Nooos!</h3>
    <p class="sr-only">There has been a critical error:</p>
    <div>
<pre>
${snitiz(err?.stack || '')}
${snitiz(err?.type || '')}
${snitiz(`${err?.statusText || ''} ${err?.status || ''}`.trim())}
${snitiz(String(topStoriesStatus))}
${snitiz(err?.top_stories?.error || '')}
${snitiz(routeError)}
</pre>
    </div>
  </div>
</li>`
  articlesEl.innerHTML = errorMarkup
}
