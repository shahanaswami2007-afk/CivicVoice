import axios from 'axios'

// Only these backend domains are allowed for API requests.
const allowedDomains = ['localhost', '127.0.0.1']
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000'
const apiDomain = new URL(apiUrl).hostname

if (!allowedDomains.includes(apiDomain)) {
  throw new Error('API domain is not allowed')
}

const api = axios.create({
  baseURL: apiUrl,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const requestUrl = new URL(config.url || '', config.baseURL)

  if (!allowedDomains.includes(requestUrl.hostname) || requestUrl.origin !== new URL(apiUrl).origin) {
    return Promise.reject(new Error('Request to this domain is not allowed'))
  }

  return config
})

export default api
