export type AlgoConfig = {
  network: 'TESTNET' | 'MAINNET' | ''  // '' = localnet (Algokit)
  algodUrl: string
  indexerUrl: string
}

export function getAlgodConfigFromViteEnvironment(): AlgoConfig {
  // Simplified — swap via VITE_ALGO_NETWORK env var if desired
  const net = (import.meta.env.VITE_ALGO_NETWORK ?? 'TESTNET') as AlgoConfig['network']
  return net === 'MAINNET'
    ? { network: 'MAINNET', algodUrl: 'https://mainnet-api.algonode.cloud', indexerUrl: 'https://mainnet-idx.algonode.cloud' }
    : net === 'TESTNET'
    ? { network: 'TESTNET', algodUrl: 'https://testnet-api.algonode.cloud', indexerUrl: 'https://testnet-idx.algonode.cloud' }
    : { network: '', algodUrl: 'http://localhost:4001', indexerUrl: 'http://localhost:8980' }
}
