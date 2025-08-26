import { useEffect, useState } from 'react'
import { listProjects, Project } from '../api'
import PitchCard from '../components/PitchCard'
import { WithWalletProvider } from '../components/WalletProvider'
import ConnectWallet from '../components/ConnectWallet'
import logo from '../assets/logo.svg'
import { Link } from 'react-router-dom'

export default function App() {
  const [projects, setProjects] = useState<Project[]>([])
  const [open, setOpen] = useState(false)

  useEffect(() => {
    listProjects().then(setProjects).catch(console.error)
  }, [])

  return (
    <WithWalletProvider>
      <div className="min-h-screen">
        <nav className="navbar bg-base-200 sticky top-0 z-10">
          <div className="flex-1">
            <img src={logo} className="h-10 mr-3" />
            <a className="btn btn-ghost normal-case text-xl">Hyperdrive</a>
          </div>
          <div className="flex gap-2">
            <Link to="/create" className="btn btn-success">Create Project</Link>
            <button className="btn" onClick={() => setOpen(true)}>Connect Wallet</button>
          </div>
        </nav>

        <header className="hero bg-base-100">
          <div className="hero-content text-center">
            <div className="max-w-3xl">
              <h1 className="text-5xl font-bold">Launch your Algorand project</h1>
              <p className="py-6 opacity-80">
                Post a pitch, set a goal, seed your token pool and let the community fund you. No gatekeepers.
              </p>
            </div>
          </div>
        </header>

        <section className="px-6 py-8">
          <h2 className="text-2xl mb-4">Live Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(p => <PitchCard key={p.id} p={p} />)}
          </div>
        </section>

        <section className="px-6 py-8 bg-base-200">
          <h2 className="text-2xl mb-4">How it works</h2>
          <ol className="list-decimal list-inside space-y-2 opacity-90">
            <li>Developer posts a pitch with details and goal (min 1000 ALGO).</li>
            <li>Developer creates the smart contract and seeds 2% ALGO deposit + token pool.</li>
            <li>Investors contribute before the deadline; on success they claim tokens, on failure they get refunds.</li>
            <li>Creator withdraws funds (minus platform fee per contract) once funded.</li>
          </ol>
        </section>

        <section className="px-6 py-8">
          <h2 className="text-2xl mb-4">FAQ</h2>
          <div className="join join-vertical w-full">
            <div className="collapse join-item collapse-arrow border border-base-300">
              <input type="checkbox" />
              <div className="collapse-title text-xl font-medium">Do I need admin approval?</div>
              <div className="collapse-content"><p>No. Pitches appear immediately once created.</p></div>
            </div>
            <div className="collapse join-item collapse-arrow border border-base-300">
              <input type="checkbox" />
              <div className="collapse-title text-xl font-medium">Which wallets are supported?</div>
              <div className="collapse-content"><p>Defly and Pera via use-wallet-react.</p></div>
            </div>
            <div className="collapse join-item collapse-arrow border border-base-300">
              <input type="checkbox" />
              <div className="collapse-title text-xl font-medium">Who holds my funds?</div>
              <div className="collapse-content"><p>Your wallet signs transactions. Funds are held by the on-chain contract you interact with.</p></div>
            </div>
          </div>
        </section>

        <footer className="footer p-10 bg-base-200 text-base-content">
          <aside>
            <img src={logo} className="h-10" />
            <p>Hyperdrive • Community crowdfunding for Algorand builders</p>
          </aside>
        </footer>

        <ConnectWallet openModal={open} closeModal={() => setOpen(false)} />
      </div>
    </WithWalletProvider>
  )
}
