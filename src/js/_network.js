import { simpleRouter } from './_simple_router'
import { Toast } from '@bnjmnrsh/toast'

/**
 * Disable or enable links based on whether or not the section has an entry in localStorage.
 * @param {NodeList} navEls
 * @param {boolean} disable
 * @returns void
 */
function disableEnableLinks(navEls, disable = true) {
  if (!navEls) return
  navEls.forEach(function (el) {
    if (disable) {
      if (el.dataset.stored === 'false') {
        el.setAttribute('data-hash', el.href?.split('#')[1])
        el.removeAttribute('href')
        el.setAttribute('aria-disabled', true)
      }
    } else {
      if (el.dataset.stored === 'false' && el.dataset.hash) {
        console.log('disableEnableLinks', el.dataset)
        el.setAttribute('href', '#' + el.dataset.hash)
        el.removeAttribute('aria-disabled')
        el.removeAttribute('data-hash')
      }
    }
  })
}

/**
 * Detect network availability
 *
 * @returns void
 */
export function networkAvailability() {
  const status = navigator.onLine ? 'online' : 'offline'
  document.body.setAttribute('data-network', status)

  const networkNotice = new Toast()
  let currentNotice = ''
  let timeStamp = Date.now()

  window.addEventListener('offline', (e) => {
    const nav = document.querySelectorAll('.noise .pill')
    console.warn('Network unavailable', nav)
    timeStamp = Date.now()
    disableEnableLinks(nav)
    document.body.setAttribute('data-network', 'offline')
    currentNotice = networkNotice.create(
      'Sorry, you are currently offline',
      0,
      false,
      true,
      ['offline-notice']
    )
  })

  window.addEventListener('online', () => {
    const nav = document.querySelectorAll('.noise .pill')
    console.warn('Network available', nav)
    document.body.setAttribute('data-network', 'online')
    disableEnableLinks(nav, false)
    if (Date.now() - timeStamp > 30000) simpleRouter()
    networkNotice.destroy(currentNotice)
  })
}
