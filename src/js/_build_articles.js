import { snitiz } from './_helpers'
import { aSections } from './_section_array'
import { observer } from './_observer'

/**
 * Build the articles from API data, triggered by _simple_router.js
 *
 * @param {object} oData - The incoming API data.
 */
export const buildArticlesUI = function (oData) {
  const articleList = document.querySelector('#articles')

  // prettier-ignore
  articleList.innerHTML =
            oData.top_stories.results
                .map(function (article) {
                    const validSection = aSections.indexOf(snitiz(article.section)) >= 0
                    if (!validSection) {
                        if (
                          article.section === 'admin' ||
                          article.section === 'espanol'
                        )
                          return '' // remove empty 'admin' sections, and Spanish articles
                    }

                    if (!article.abstract) return '' // remove orphaned articles

                    let assembly = `<li>
                                    <article class="news-item ${snitiz(article.section)}">
                                        <header>`
                    // Account for multimedia not coming in as expected.
                    if (
                        'multimedia' in article &&
                        article.multimedia !== null &&
                        article.multimedia.length >= 3
                    ) {
                        assembly += `<a href="${snitiz(article?.url)}" title="${snitiz(article.title)}">
                          <img class="loading-bg"
                                srcset="
    ${snitiz(article.multimedia[0]?.url)} ${snitiz(article?.multimedia[0]?.width)}w,
    ${snitiz(article.multimedia[1]?.url)} ${snitiz(article?.multimedia[1]?.width)}w,
    ${snitiz(article.multimedia[2]?.url)} ${snitiz(article?.multimedia[2]?.width)}w"

                            src="${snitiz(article.multimedia[1]?.url)}"
                            height="${snitiz(article.multimedia[1]?.height)}"
                            width="${snitiz(article?.multimedia[1]?.width)}"
                            alt="${snitiz(article?.multimedia[1]?.copyright)}"
                            loading="lazy" role="presentation"/></a>`
                    }
                    assembly += `</header>
                                        <section class="news-content">
                                            <header>
                                                <h3 class="hyphens"><a href="${snitiz(article.url)
                        }">${snitiz(article.title)}</a></h3>
                                                  <p class="details">`
                    if (validSection) {
                        assembly += `<a class="pill ${snitiz(article.section)}" href="https://www.nytimes.com/section/${snitiz(article.section)}">${snitiz(article.section)}</a>`
                    } else if (article.section) {
                        assembly += `<span class="pill ${snitiz(article.section)}">${snitiz(article.section)}</span>`
                    }
                    assembly += `
                                                    ${article?.byline ? '<span class="byline">' : ''}
                                                    ${article?.byline ? snitiz(article?.byline) : ''}
                                                    ${article?.byline ? '</span>' : ''}
                                                </p>
                                            </header>
                                            <div class="abstract">`
                    if (article.abstract) {
                        assembly += `<p class="hyphens">${snitiz(article?.abstract)}
                                        <a href="${snitiz(article.url)}" title="${snitiz( article.title)}" class="read-more">[...more]</a>
                                      </p>`
                    }
                    assembly += `</div>
                                        </section>
                                    </article>
                                </li>`
                    return assembly
                }).join('')

  observer(
    { root: document.querySelector('#newsfeed-wrap'), threshold: 0.25 },
    '.news-item'
  )
}
