import { Satchel } from '@bnjmnrsh/satchel'
import { hasArticles } from './_helpers'

const API = 'https://news.bnjmnrsh.com'

/**
 * Gets Articles stored in localStorage using Satchel
 *
 * @param {string} sSection - The section key to retrieve articles for.
 * @param {boolean} [bForceStore=false] - Force retrieval of stale values from store.
 * @returns {Article[] | false} The array of article objects, or false if none found.
 */
function getStoredArticles(sSection, bForceStore = false) {
  const storedArticles = Satchel.getSatchel(sSection, true, 'svn-store')
  if (!storedArticles) {
    console.warn(`storedArticles no results for "${sSection}"`)
    return false
  }
  console.log('storedArticles section:', storedArticles?.getKey())
  console.log('storedArticles isFresh:', storedArticles?.isFresh())
  if (storedArticles?.isFresh() || !navigator.onLine || bForceStore) {
    const inStorage = storedArticles?.get(
      !navigator.onLine || bForceStore
    )?.data
    if (hasArticles(inStorage)) return inStorage
    console.log(`${sSection} not in localStorage ...`)
    return false
  }
  return false
}

async function fetchArticles(sSection) {
  console.log('fetching fresh articles...')
  // Skip the browser's HTTP cache, which Cloudflare sets to 4 hours. Satchel keeps
  // articles for 5 minutes, and the Worker has its own cache.
  const articles = fetch(API + '?section=' + sSection, { cache: 'no-store' })
    .then(function (resp) {
      if (resp.ok && resp.status === 200) return resp.json()
      throw resp
    })
    .then(function (data) {
      if (data.top_stories.status !== 'OK' || !hasArticles(data)) {
        throw data
      }
      // Store in localStorage
      const expiry = Date.now() + 300000 //  120000 = 2min, 300000 = 5min
      Satchel.setKey(sSection, { data, expiry }, true, 'svn-store')
      return data
    })
    .catch(function (errs) {
      console.warn(errs)
      // This is very simplistic
      if (errs?.top_stories?.status !== 200) {
        console.warn(
          `${errs?.top_stories?.status} status code, attempting to load stale ${sSection} from store...`
        )
        const staleArticles = getStoredArticles(sSection, true) // check for stale data
        if (staleArticles) return staleArticles
      }
      throw errs
    })
  return articles
}

/**
 * Gets the articles, defaults to 'home' section.
 *
 * @param {string} [sSection='home']
 */
export async function getArticles(sSection = 'home') {
  // Set UI loading state
  document.body.classList.add('loading')
  return new Promise((resolve, reject) => {
    const articlesEl = document.querySelector('#articles')
    if (!articlesEl) {
      return reject(new Error('Articles container (#articles) not found'))
    }
    const freshStoredArticles = getStoredArticles(sSection)
    if (freshStoredArticles) {
      return resolve(freshStoredArticles)
    } else {
      fetchArticles(sSection)
        .then((articles) => {
          return resolve(articles)
        })
        .catch((err) => {
          console.warn(err)
          const staleStoredArticles = getStoredArticles(sSection, true)
          if (staleStoredArticles) {
            return resolve(staleStoredArticles)
          } else {
            return reject(err)
          }
        })
    }
  })
}
