const BASE_URL = 'http://localhost:7070'
const LOGIN_ENDPOINT = "/auth/login";
const REGISTER_ENDPOINT = "/createuser";
const TOKEN_KEY = 'jwtToken'

function saveJwtToken(jwt) {
  if (typeof window !== 'undefined' && jwt) { 
    localStorage.setItem(TOKEN_KEY, jwt)
  }
}

function readJwtToken() {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(TOKEN_KEY)
}

function decodeJwtPayload(token) {
  const parts = token.split('.')
  if (parts.length !== 3) {
    throw new Error('Invalid JWT format')
  }

  const payload = parts[1]
  const jsonPayload = atob(payload)

  return JSON.parse(jsonPayload)
}

/**
 * Unpacks JWT claims and returns normalized user info.
 * @param {string} [jwt] Optional token. Falls back to token in localStorage.
 * @returns {{username: string|null, roles: string[], payload: object, token: string}}
 */
export function unpackToken() {
  const token = readJwtToken()
  if (!token) {
    throw new Error('No JWT token available to unpack.')
  }

  const payload = decodeJwtPayload(token)
  const { username = null, roles = "" } = payload
  return {username, roles: Array.isArray(roles) ? roles : roles.split(',').map(r => r.trim())}
}

/**
 * POST /api/auth/login
 * @param {{ email: string, password: string }} credentials
 * @returns {Promise<any>} Expected to include JWT token in response
 */
export async function login(credentials) {
  const response = await fetch(`${BASE_URL}${LOGIN_ENDPOINT}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  })

  if (!response.ok) {
    throw new Error(`Login failed: ${response.status}`)
  }

  const data = await response.json();


  const jwt = data?.token ?? data?.jwt ?? data?.accessToken

  if (!jwt) {
    throw new Error('Login response did not contain a JWT token')
  }

  saveJwtToken(jwt)

  return data;
}

export function loggedIn() {
    return localStorage.getItem("jwtToken") !== null;
}

/**
 * Generic API requester for auth endpoints.
 * Supports GET/POST/PUT/DELETE, optional body, and optional auth.
 *
 * @param {string} url Relative path (e.g. '/userprotected') or full URL
 * @param {object} options fetch options
 * @returns {Promise<any>}
 */
export async function fetchFromServer(url, options = {}) {
  const {
    includeAuth: includeAuthOption,
    jwt: providedJwt,
    method: optionMethod,
    headers: optionHeaders,
    body: optionBody,
    ...restOptions
  } = options

  const method = (optionMethod ?? 'GET').toUpperCase()
  const headers = { ...(optionHeaders ?? {}) }
  const shouldIncludeAuth = includeAuthOption ?? true


  if (shouldIncludeAuth) {
    const token = providedJwt ?? readJwtToken()
    if (!token) {
      throw new Error('No JWT token available. Login first or provide a token.')
    }
    headers.Authorization = `Bearer ${token}`
  }

  let body = optionBody
  const hasBody = body !== undefined && body !== null && method !== 'GET' && method !== 'HEAD'

  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData
  if (hasBody && !isFormData && typeof body !== 'string') {
    headers['Content-Type'] = headers['Content-Type'] ?? 'application/json'
    body = JSON.stringify(body)
  }

  const requestOptions = {
    ...restOptions,
    method,
    headers,
  }

  if (hasBody) {
    requestOptions.body = body
  } 

  const finalUrl = /^https?:\/\//.test(url) // If url starts with http:// or https://, treat as absolute URL
    ? url
    : `${BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`

  const response = await fetch(finalUrl, requestOptions)

  if (!response.ok) {
    const errorText = await response.text().catch(() => '')
    throw new Error(`Request failed (${method} ${finalUrl}): ${response.status} ${errorText}`.trim())
  }

  const contentType = response.headers.get('content-type') ?? ''
  if (contentType.includes('application/json')) {
    return response.json()
  }
  return response.text()
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
}

export async function register(user) {
  const response = await fetch(`${BASE_URL}${REGISTER_ENDPOINT}`, {
    method: 'POST',
    headers: {  'Content-Type': 'application/json' },
    body: JSON.stringify(user),
    includeAuthOption: false
  })
  if (!response.ok) {
    const errorText = await response.text().catch(() => '')
    throw new Error(`Registration failed: ${response.status} ${errorText}`.trim())
  }

  return response.json()
}

export function getAllUsers() {
  return fetchFromServer('/users') 
}

export function getUserById(id) {
    return fetchFromServer(`users/${id}`);
}

export function updateUser(id, userData) {
    return fetchFromServer(`users/${id}`, {
        method: "PUT",
        body: JSON.stringify(userData)
    });
}

export function deleteUser(id) {
    return fetchFromServer(`users/${id}`, {
        method: "DELETE"
    });
}

export function createEvent(eventData) {
    return fetchFromServer('events', {
        method: "POST",
        body: eventData
    });
}

export function getMyEvents() {
    return fetchFromServer('events/myEvents');
}