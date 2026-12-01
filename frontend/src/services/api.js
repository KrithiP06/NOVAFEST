
const API_URL = (
  import.meta.env.VITE_API_URL ||
  'http://localhost:5000/api'
).replace(/\/+$/, '')

const TOKEN_KEY = 'novafest_token'

export function getToken() {
  return sessionStorage.getItem(TOKEN_KEY)
}

export function setToken(token) {
  sessionStorage.setItem(TOKEN_KEY, token)
}

export function clearToken() {
  sessionStorage.removeItem(TOKEN_KEY)
}

export async function apiRequest(
  endpoint,
  {
    method = 'GET',
    body,
    authenticated = false,
  } = {}
) {
  const headers = {
    Accept: 'application/json',
  }

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  if (authenticated) {
    const token = getToken()

    if (!token) {
      throw new Error('Please log in to continue.')
    }

    headers.Authorization = `Bearer ${token}`
  }

  let response

  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      method,
      headers,
      body: body !== undefined
        ? JSON.stringify(body)
        : undefined,
      signal: AbortSignal.timeout(20000),
    })
  } catch {
    throw new Error(
      'Unable to connect to NOVAFEST. Please try again.'
    )
  }

  const data = await response.json().catch(() => null)

  if (!response.ok || data?.success !== true) {
    const error = new Error(
      data?.message || 'Something went wrong.'
    )

    error.status = response.status
    error.details = data?.errors || []

    if (authenticated && response.status === 401) {
      clearToken()

      window.dispatchEvent(
        new Event('novafest:unauthorized')
      )
    }

    throw error
  }

  return data
}

export const authApi = {
  signup: (body) =>
    apiRequest('/auth/signup', {
      method: 'POST',
      body,
    }),

  login: (body) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body,
    }),

  me: () =>
    apiRequest('/auth/me', {
      authenticated: true,
    }),
}

export const eventsApi = {
  getAll: () => apiRequest('/events'),

  getById: (eventId) =>
    apiRequest(`/events/${encodeURIComponent(eventId)}`),

  create: (body) =>
    apiRequest('/events', {
      method: 'POST',
      body,
      authenticated: true,
    }),

  updateStatus: (eventId, status) =>
    apiRequest(`/events/${encodeURIComponent(eventId)}/status`, {
      method: 'PATCH',
      body: { status },
      authenticated: true,
    }),
}

export const registrationsApi = {
  create: (body) =>
    apiRequest('/registrations', {
      method: 'POST',
      body,
      authenticated: true,
    }),

  getMine: () =>
    apiRequest('/registrations/me', {
      authenticated: true,
    }),
}

export const passesApi = {
  generate: (registrationId) =>
    apiRequest(
      `/passes/generate/${encodeURIComponent(registrationId)}`,
      {
        method: 'POST',
        authenticated: true,
      }
    ),

  checkIn: (token) =>
    apiRequest('/passes/check-in', {
      method: 'POST',
      body: { token },
      authenticated: true,
    }),
}

export const contactApi = {
  submit: (body) =>
    apiRequest('/contact', {
      method: 'POST',
      body,
    }),

  getAll: () =>
    apiRequest('/contact', {
      authenticated: true,
    }),

  updateStatus: (enquiryId, status) =>
    apiRequest(
      `/contact/${encodeURIComponent(enquiryId)}/status`,
      {
        method: 'PATCH',
        body: { status },
        authenticated: true,
      }
    ),
}

export const adminApi = {
  dashboard: () =>
    apiRequest('/admin/dashboard', {
      authenticated: true,
    }),

  students: () =>
    apiRequest('/admin/students', {
      authenticated: true,
    }),

  events: () =>
    apiRequest('/admin/events', {
      authenticated: true,
    }),

  registrations: () =>
    apiRequest('/admin/registrations', {
      authenticated: true,
    }),

  passes: () =>
    apiRequest('/admin/passes', {
      authenticated: true,
    }),
}
