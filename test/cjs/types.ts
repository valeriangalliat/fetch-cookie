import fetchCookie from 'fetch-cookie'
import nodeFetch3 from 'node-fetch'
import nodeFetch2 from 'node-fetch-2'

fetchCookie(nodeFetch3)
fetchCookie(nodeFetch2)
fetchCookie(globalThis.fetch)
