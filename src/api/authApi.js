const DEFAULT_API_BASE_URL = 'https://medguardianofficial.com'

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL
).replace(/\/+$/, '')

export const TOKEN_STORAGE_KEY = 'mg_auth_token'
export const SESSION_STORAGE_KEY = 'mg_session'

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

export function getStoredSession() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveAuthSession({ token, expiresAt, fullName, email, id }) {
  const session = {
    token,
    expiresAt: expiresAt || null,
    name: fullName || '',
    fullName: fullName || '',
    email: email || '',
    id: id ?? null,
  }
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token)
    }
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session))
  } catch {
    // ignore storage quota errors
  }
  return session
}

export function clearAuthSession() {
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY)
    localStorage.removeItem(SESSION_STORAGE_KEY)
  } catch {
    // ignore storage errors
  }
}

async function requestJson(path, options = {}) {
  const url = `${API_BASE_URL}${path}`
  let response
  try {
    response = await fetch(url, {
      ...options,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers || {}),
      },
    })
  } catch {
    const err = new Error(
      `Unable to connect to Med Guardian server at ${API_BASE_URL}. Please ensure the Spring Boot backend is running.`
    )
    err.status = 0
    err.fieldErrors = null
    throw err
  }

  let data = null
  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    try {
      data = await response.json()
    } catch {
      data = null
    }
  }

  if (!response.ok || (data && data.status === 'FAILED')) {
    const err = new Error(
      (data && data.message) || `Request failed with status ${response.status}`
    )
    err.status = response.status
    err.fieldErrors = (data && data.errors) || null
    err.data = data
    throw err
  }

  return data
}

export function registerUser({ fullName, email, password, confirmPassword }) {
  return requestJson('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ fullName, email, password, confirmPassword }),
  })
}

export function loginUser({ email, password }) {
  return requestJson('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export function fetchAuthSession(token = getStoredToken()) {
  return requestJson('/api/auth/session', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}

export function fetchCurrentUser(token = getStoredToken()) {
  return requestJson('/api/user/me', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}
