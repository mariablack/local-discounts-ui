import { API_BASE_URL } from '../utils/constants'

class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const handleResponse = async (response) => {
  if (!response.ok) {
    throw new ApiError(`HTTP error! status: ${response.status}`, response.status)
  }
  return response.json()
}

export const fetchCategories = async () => {
  const response = await fetch(`${API_BASE_URL}/business-category`, {
    headers: {
      'X-Tenant-ID': 1
    }
  })
  return handleResponse(response)
}

export const fetchBusinesses = async () => {
  const response = await fetch(`${API_BASE_URL}/business`, {
    headers: {
      'X-Tenant-ID': 1
    }
  })
  return handleResponse(response)
}

export const fetchBusinessById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/business/${id}`, {
    headers: {
      'X-Tenant-ID': 1
    }
  })
  return handleResponse(response)
}