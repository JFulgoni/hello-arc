import { useState, useEffect } from 'react'
import { ethers } from 'ethers'
import { CONTRACT_ADDRESS, CONTRACT_ABI, CHAIN_CONFIG } from './config'
import './App.css'

function App() {
  const [account, setAccount] = useState(null)
  const [greeting, setGreeting] = useState('')
  const [newGreeting, setNewGreeting] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [txHash, setTxHash] = useState('')

  // Check if wallet is connected on load
  useEffect(() => {
    checkIfWalletIsConnected()
  }, [])

  // Load greeting when account changes
  useEffect(() => {
    if (account) {
      loadGreeting()
    }
  }, [account])

  const checkIfWalletIsConnected = async () => {
    try {
      if (!window.ethereum) {
        setError('Please install MetaMask to use this app')
        return
      }

      const accounts = await window.ethereum.request({ method: 'eth_accounts' })

      if (accounts.length > 0) {
        setAccount(accounts[0])
      }
    } catch (err) {
      console.error('Error checking wallet connection:', err)
    }
  }

  const connectWallet = async () => {
    try {
      setError('')

      if (!window.ethereum) {
        setError('Please install MetaMask')
        return
      }

      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      })

      setAccount(accounts[0])

      // Try to switch to Arc Testnet or add it
      try {
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: CHAIN_CONFIG.chainId }],
        })
      } catch (switchError) {
        // This error code indicates that the chain has not been added to MetaMask
        if (switchError.code === 4902) {
          try {
            await window.ethereum.request({
              method: 'wallet_addEthereumChain',
              params: [CHAIN_CONFIG],
            })
          } catch (addError) {
            setError('Failed to add Arc Testnet to MetaMask')
          }
        } else {
          setError('Failed to switch to Arc Testnet')
        }
      }
    } catch (err) {
      setError('Failed to connect wallet: ' + err.message)
    }
  }

  const loadGreeting = async () => {
    try {
      setLoading(true)
      setError('')

      const provider = new ethers.BrowserProvider(window.ethereum)
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider)

      const currentGreeting = await contract.getGreeting()
      setGreeting(currentGreeting)
    } catch (err) {
      setError('Failed to load greeting: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const updateGreeting = async () => {
    try {
      if (!newGreeting.trim()) {
        setError('Please enter a greeting')
        return
      }

      setLoading(true)
      setError('')
      setTxHash('')

      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer)

      const tx = await contract.setGreeting(newGreeting)
      setTxHash(tx.hash)

      await tx.wait()

      // Reload greeting after successful transaction
      await loadGreeting()
      setNewGreeting('')
      setTxHash('')
    } catch (err) {
      setError('Failed to update greeting: ' + err.message)
      setTxHash('')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>HelloArchitect DApp</h1>
        <p className="subtitle">Interact with HelloArchitect contract on Arc Testnet</p>
      </header>

      <main className="App-main">
        {!account ? (
          <div className="card">
            <h2>Connect Your Wallet</h2>
            <p>Connect your MetaMask wallet to interact with the smart contract</p>
            <button onClick={connectWallet} className="connect-button">
              Connect MetaMask
            </button>
          </div>
        ) : (
          <>
            <div className="card">
              <h3>Connected Account</h3>
              <p className="account-address">{account}</p>
              <p className="network-info">Network: Arc Testnet</p>
            </div>

            <div className="card">
              <h3>Current Greeting</h3>
              {loading && !greeting ? (
                <p>Loading...</p>
              ) : (
                <p className="greeting-display">{greeting || 'No greeting set'}</p>
              )}
              <button onClick={loadGreeting} disabled={loading} className="refresh-button">
                {loading ? 'Refreshing...' : 'Refresh Greeting'}
              </button>
            </div>

            <div className="card">
              <h3>Update Greeting</h3>
              <input
                type="text"
                value={newGreeting}
                onChange={(e) => setNewGreeting(e.target.value)}
                placeholder="Enter new greeting"
                className="greeting-input"
                disabled={loading}
              />
              <button
                onClick={updateGreeting}
                disabled={loading || !newGreeting.trim()}
                className="update-button"
              >
                {loading ? 'Updating...' : 'Update Greeting'}
              </button>
            </div>

            {txHash && (
              <div className="card tx-info">
                <p>Transaction submitted!</p>
                <a
                  href={`https://testnet.arcscan.app/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tx-link"
                >
                  View on ArcScan
                </a>
              </div>
            )}
          </>
        )}

        {error && (
          <div className="card error-card">
            <p className="error-message">{error}</p>
          </div>
        )}

        <div className="info-card">
          <h4>Contract Details</h4>
          <p><strong>Address:</strong> {CONTRACT_ADDRESS}</p>
          <a
            href={`https://testnet.arcscan.app/address/${CONTRACT_ADDRESS}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Contract on ArcScan
          </a>
          <p className="faucet-info">
            Need testnet USDC? Visit <a href="https://faucet.circle.com/" target="_blank" rel="noopener noreferrer">Circle Faucet</a>
          </p>
        </div>
      </main>
    </div>
  )
}

export default App
