import axios from 'axios'

// Simple API helper used by the portfolio and admin pages
export const apiClient = axios.create({
  // Fix: in production use env (or /api when served by Express); in dev default to localhost
  baseURL: "https://vibe-portfolio-backend.onrender.com/api",
  timeout: 10000,
})

export async function fetchProjects() {
  const { data } = await apiClient.get('/projects')
  return data.projects
}

export async function fetchSkills() {
  const { data } = await apiClient.get('/skills')
  return data.skills
}

export async function submitContact(payload) {
  const { data } = await apiClient.post('/contact', payload)
  return data.contact
}

export async function createProject(payload, adminKey) {
  const { data } = await apiClient.post('/projects', payload, {
    headers: { 'x-admin-key': adminKey },
  })
  return data.project
}

// The admin key is sent in a header so only you can add data
export async function createSkill(payload, adminKey) {
  const { data } = await apiClient.post('/skills', payload, {
    headers: { 'x-admin-key': adminKey },
  })
  return data.skill
}

