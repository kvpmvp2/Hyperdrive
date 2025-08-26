import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './pages/App'
import CreateProject from './pages/CreateProject'
import ProjectDetail from './pages/ProjectDetail'
import './index.css'

const router = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/create', element: <CreateProject /> },
  { path: '/project/:id', element: <ProjectDetail /> },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
