/**
 * A simple Intersection Observer handler
 *
 * @param {object} options object
 * @param {string} targets selector for target elements, defaults to '.observable'
 * @param {string} targetObservedClass class assigned to observed elements, defaults to 'loaded'
 * @returns {void}
 */
export function observer(
  options = {},
  targets = '.observable',
  targetObservedClass = 'loaded'
) {
  const defaults = {
    root: document.querySelector('body'),
    rootMargin: '0px',
    threshold: 1.0
  }
  options = { ...defaults, ...options }

  const targetEls = document.querySelectorAll(targets)

  if (!targetEls.length) {
    console.warn('No observable elements named', targets)
    return
  }

  const handleIntersection = function (entries, obs) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add(targetObservedClass)
        obs.unobserve(entry.target)
      }
    })
  }
  const io = new IntersectionObserver(handleIntersection, options)
  targetEls.forEach((el) => io.observe(el))
}
