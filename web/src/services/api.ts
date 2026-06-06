import axios from 'axios'

const API_BASE = 'http://localhost:3000/api'

export interface LoginResponse {
  token: string
}

export interface LoginError {
  error: string
}

export async function login(username: string, password: string): Promise<LoginResponse> {
  const response = await axios.post<LoginResponse>(`${API_BASE}/login`, { username, password })
  return response.data
}
