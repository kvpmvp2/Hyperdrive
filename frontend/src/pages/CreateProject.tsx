import { useState } from 'react'
import { createProject, uploadFile } from '../api'
import { useNavigate } from 'react-router-dom'

export default function CreateProject() {
  const navigate = useNavigate()
  const [thumbnail, setThumbnail] = useState<File | null>(null)
  const [saving, setSaving] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSaving(true)
    const fd = new FormData(e.currentTarget as HTMLFormElement)
    let thumbName: string | undefined
    if (thumbnail) {
      const up = await uploadFile(thumbnail)
      thumbName = up.url // backend returns /uploads/...
    }
    const payload = {
      name: String(fd.get('name')),
      creator: String(fd.get('creator')),
      category: String(fd.get('category')) as any,
      goal_algo: Number(fd.get('goal_algo')),
      token_pool: String(fd.get('token_pool') || ''),
      description: String(fd.get('description')),
      problem: String(fd.get('problem')),
      solution: String(fd.get('solution')),
      incentives: String(fd.get('incentives') || ''),
      contact_email: String(fd.get('contact_email')),
      project_link: String(fd.get('project_link') || ''),
      thumbnail: thumbName,
      pitch_markdown: String(fd.get('pitch_markdown') || '')
    }
    const p = await createProject(payload as any)
    navigate(`/project/${p.id}`)
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl mb-4">Create a Project</h1>
      <form className="space-y-4" onSubmit={onSubmit}>
        <div className="grid md:grid-cols-2 gap-4">
          <label className="form-control">
            <div className="label"><span className="label-text">Project Name</span></div>
            <input name="name" className="input input-bordered" required />
          </label>
          <label className="form-control">
            <div className="label"><span className="label-text">Creator / Team</span></div>
            <input name="creator" className="input input-bordered" required />
          </label>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <label className="form-control">
            <div className="label"><span className="label-text">Category</span></div>
            <select name="category" className="select select-bordered" required>
              <option>Defi</option>
              <option>Gaming</option>
              <option>Social</option>
              <option>Logistics</option>
              <option>Infrastructure</option>
              <option>Other</option>
            </select>
          </label>

          <label className="form-control">
            <div className="label"><span className="label-text">Funding Goal (ALGO)</span></div>
            <input type="number" min={1000} name="goal_algo" className="input input-bordered" required />
          </label>

          <label className="form-control">
            <div className="label"><span className="label-text">Token Pool</span></div>
            <input name="token_pool" className="input input-bordered" placeholder="e.g., 1,000,000 HYP" />
          </label>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <label className="form-control">
            <div className="label"><span className="label-text">Contact Email</span></div>
            <input type="email" name="contact_email" className="input input-bordered" required />
          </label>
          <label className="form-control">
            <div className="label"><span className="label-text">Project Link</span></div>
            <input name="project_link" className="input input-bordered" placeholder="https://" />
          </label>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <label className="form-control">
            <div className="label"><span className="label-text">Product Description</span></div>
            <textarea name="description" className="textarea textarea-bordered" rows={4} required></textarea>
          </label>
          <label className="form-control">
            <div className="label"><span className="label-text">Problem Statement</span></div>
            <textarea name="problem" className="textarea textarea-bordered" rows={4} required></textarea>
          </label>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <label className="form-control">
            <div className="label"><span className="label-text">Solution Summary</span></div>
            <textarea name="solution" className="textarea textarea-bordered" rows={4} required></textarea>
          </label>
          <label className="form-control">
            <div className="label"><span className="label-text">Additional Incentives (optional)</span></div>
            <textarea name="incentives" className="textarea textarea-bordered" rows={4}></textarea>
          </label>
        </div>

        <label className="form-control">
          <div className="label"><span className="label-text">Pitch Deck (Markdown)</span></div>
          <textarea name="pitch_markdown" className="textarea textarea-bordered" rows={6} placeholder="# Pitch Deck\n..."></textarea>
        </label>

        <label className="form-control">
          <div className="label"><span className="label-text">Thumbnail</span></div>
          <input type="file" accept="image/*" className="file-input file-input-bordered" onChange={(e) => setThumbnail(e.target.files?.[0] || null)} />
        </label>

        <div className="flex gap-3">
          <button className={`btn btn-primary ${saving ? 'loading' : ''}`} type="submit">Post Pitch</button>
        </div>
      </form>
    </div>
  )
}
