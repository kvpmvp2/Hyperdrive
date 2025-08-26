import { Link } from 'react-router-dom'
import { Project } from '../api'

const categoryColor: Record<Project['category'], string> = {
  Defi: 'badge-info',
  Gaming: 'badge-secondary',
  Social: 'badge-accent',
  Logistics: 'badge-warning',
  Infrastructure: 'badge-success',
  Other: 'badge'
}

export default function PitchCard({ p }: { p: Project }) {
  return (
    <div className="card bg-base-200 shadow-xl">
      <figure className="px-6 pt-6">
        <div className="w-full h-36 bg-base-100 rounded-xl flex items-center justify-center overflow-hidden">
          {p.thumbnail ? (
            <img src={`${import.meta.env.VITE_API_BASE || 'http://localhost:8000'}${p.thumbnail.startsWith('/uploads') ? p.thumbnail : '/uploads/' + p.thumbnail}`} alt={p.name} className="object-cover w-full h-full" />
          ) : (
            <span className="opacity-70">No image</span>
          )}
        </div>
      </figure>
      <div className="card-body">
        <div className="flex items-center justify-between">
          <h2 className="card-title">{p.name}</h2>
          <div className={`badge ${categoryColor[p.category]}`}>{p.category}</div>
        </div>
        <div className="text-sm opacity-80">By {p.creator}</div>
        <div className="mt-2">
          <div className="text-sm">Goal: {p.goal_algo.toLocaleString()} ALGO</div>
          <div className="text-sm">Raised: {p.raised_algo.toLocaleString()} ALGO</div>
          <div className="text-sm">Token Pool: {p.token_pool || '—'}</div>
        </div>
        <div className="card-actions justify-end mt-3">
          <Link to={`/project/${p.id}`} className="btn btn-primary">View</Link>
        </div>
      </div>
    </div>
  )
}
