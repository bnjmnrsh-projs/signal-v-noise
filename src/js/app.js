import { scrollToTop } from './_scroll_to_top.js'
import { aSections } from './_section_array.js'
import { simpleRouter } from './_simple_router.js'
import { buildNav } from './_build_nav.js'
import { networkAvailability } from './_network.js'
const app = document.querySelector('#app')

networkAvailability()
buildNav(app, aSections)
simpleRouter() // kicks off _get_articles.js
scrollToTop('#newsfeed-wrap')
