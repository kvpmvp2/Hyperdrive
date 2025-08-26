import { WalletProvider, PROVIDER_ID } from '@txnlab/use-wallet-react'
import '@txnlab/use-wallet-react/styles.css'

const providers = [
  { id: PROVIDER_ID.PERA },
  { id: PROVIDER_ID.DEFLY },
  // You can add Exodus/KMD etc if desired
]

export function WithWalletProvider({ children }: { children: React.ReactNode }) {
  return <WalletProvider providers={providers}>{children}</WalletProvider>
}
