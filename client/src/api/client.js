import axios from 'axios'

// Shared Axios instance that talks to the Express API
export const apiClient = axios.create({
  // Problem earlier: this default URL still pointed to the old deployed backend so local data was never used
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000,
})

export async function fetchProjects() {
  const { data } = await apiClient.get('/projects')
  return data.projects // Used by the Projects section to render project cards
}

export async function fetchSkills() {
  const { data } = await apiClient.get('/skills')
  return data.skills // Drives the dynamic skills grid content
}

export async function submitContact(payload) {
  const { data } = await apiClient.post('/contact', payload)
  return data.contact // Returned to confirm successful form submission
}

// Creates a new project from the admin screen using the secret key
export async function createProject(payload, adminKey) {
  const { data } = await apiClient.post('/projects', payload, {
    headers: { 'x-admin-key': adminKey },
  })
  return data.project
}

// Creates a new skill from the admin screen using the same secret key
export async function createSkill(payload, adminKey) {
  const { data } = await apiClient.post('/skills', payload, {
    headers: { 'x-admin-key': adminKey },
  })
  return data.skill
}

