import axios from 'axios'

const API = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export const api = axios.create({ baseURL: API })

export type Project = {
  id: number
  name: string
  creator: string
  category: 'Defi'|'Gaming'|'Social'|'Logistics'|'Infrastructure'|'Other'
  goal_algo: number
  token_pool?: string | null
  description: string
  problem: string
  solution: string
  incentives?: string | null
  contact_email: string
  project_link?: string | null
  app_id?: number | null
  asa_id?: number | null
  raised_algo: number
  thumbnail?: string | null
  pitch_markdown?: string | null
}

export async function listProjects() {
  const res = await api.get<Project[]>('/api/projects')
  return res.data
}

export async function createProject(payload: Omit<Project, 'id'|'raised_algo'>) {
  const res = await api.post<Project>('/api/projects', payload)
  return res.data
}

export async function getProject(id: number) {
  const res = await api.get<Project>(`/api/projects/${id}`)
  return res.data
}

export async function uploadFile(file: File) {
  const form = new FormData()
  form.append('file', file)
  const res = await api.post('/api/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return res.data as { filename: string, url: string }
}
