import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProject, Project } from '../api'
import { WithWalletProvider } from '../components/WalletProvider'
import ConnectWallet from '../components/ConnectWallet'
import { useWallet } from '@txnlab/use-wallet-react'
import algosdk, { SuggestedParams } from 'algosdk'

export default function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState<Project | null>(null)
  const [open, setOpen] = useState(false)
  const { activeAddress, signTransactions, sendTransactions } = useWallet()

  useEffect(() => {
    if (id) getProject(Number(id)).then(setProject).catch(console.error)
  }, [id])

  async function contribute() {
    if (!project) return
    if (!activeAddress) { setOpen(true); return }
    alert('This is a placeholder for the contribute flow. Wire to your App ID + ABI.')
  }

  async function createContract() {
    // NOTE: Wire this to your compiled PyTeal application + args (admin addr, goal, rate, deadline)
    alert('This is a placeholder for the create-contract flow. Use algosdk and your wallet to deploy.')
  }

  return (
    <WithWalletProvider>
      <div className="max-w-3xl mx-auto p-6 space-y-6">
        {project && (
          <>
            <h1 className="text-4xl">{project.name}</h1>
            <div className="opacity-80">by {project.creator}</div>
            <article className="prose max-w-none">
              <h3>About</h3>
              <p>{project.description}</p>
              <h3>Problem</h3>
              <p>{project.problem}</p>
              <h3>Solution</h3>
              <p>{project.solution}</p>
              {project.incentives && (<><h3>Incentives</h3><p>{project.incentives}</p></>)}
              {project.pitch_markdown && (<><h3>Pitch</h3><pre className="whitespace-pre-wrap">{project.pitch_markdown}</pre></>)}
            </article>

            <div className="card bg-base-200 p-4">
              <div>Goal: {project.goal_algo.toLocaleString()} ALGO</div>
              <div>Raised: {project.raised_algo.toLocaleString()} ALGO</div>
              <div>App ID: {project.app_id ?? '—'} | ASA ID: {project.asa_id ?? '—'}</div>
              <div className="flex gap-2 mt-3">
                <button className="btn btn-primary" onClick={contribute}>Contribute</button>
                <button className="btn" onClick={createContract}>Create Contract</button>
              </div>
            </div>
          </>
        )}

        <ConnectWallet openModal={open} closeModal={() => setOpen(false)} />
      </div>
    </WithWalletProvider>
  )
}
