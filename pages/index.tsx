import { useState, useEffect } from 'react'
import Head from 'next/head'
import { Wallet, QrCode, Download, Smartphone, Shield, Zap } from 'lucide-react'
import WalletConnectButton from '../components/WalletConnectButton'
import Dashboard from '../components/Dashboard'

export default function Home() {
  const [isConnected, setIsConnected] = useState(false)
  const [account, setAccount] = useState<string | null>(null)

  const handleConnect = (address: string) => {
    setIsConnected(true)
    setAccount(address)
  }

  const handleDisconnect = () => {
    setIsConnected(false)
    setAccount(null)
  }

  return (
    <>
      <Head>
        <title>WalletConnect V2 DApp</title>
        <meta name="description" content="Connect your wallet to decentralized applications using WalletConnect V2" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <Wallet className="h-8 w-8 text-walletconnect-blue" />
                <h1 className="ml-2 text-xl font-bold text-gray-900">WalletConnect V2 DApp</h1>
              </div>
              <WalletConnectButton 
                onConnect={handleConnect}
                onDisconnect={handleDisconnect}
                isConnected={isConnected}
                account={account}
              />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {!isConnected ? (
            <div className="text-center">
              {/* Hero Section */}
              <div className="max-w-3xl mx-auto">
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Connect Your Wallet with{' '}
                  <span className="text-walletconnect-blue">WalletConnect V2</span>
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  Securely connect your MetaMask, Trust Wallet, or any supported wallet 
                  to interact with decentralized applications.
                </p>

                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                  <div className="card text-center">
                    <Shield className="h-12 w-12 text-walletconnect-blue mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure</h3>
                    <p className="text-gray-600">
                      Your private keys never leave your wallet. All transactions are signed locally.
                    </p>
                  </div>
                  <div className="card text-center">
                    <Zap className="h-12 w-12 text-walletconnect-blue mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Fast</h3>
                    <p className="text-gray-600">
                      Lightning-fast connection and transaction processing with WalletConnect V2.
                    </p>
                  </div>
                  <div className="card text-center">
                    <Smartphone className="h-12 w-12 text-walletconnect-blue mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Mobile Ready</h3>
                    <p className="text-gray-600">
                      Works seamlessly on mobile devices with QR code scanning.
                    </p>
                  </div>
                </div>

                {/* Connect Button */}
                <div className="space-y-4">
                  <WalletConnectButton 
                    onConnect={handleConnect}
                    onDisconnect={handleDisconnect}
                    isConnected={isConnected}
                    account={account}
                    size="large"
                  />
                  
                  {/* Download APK Button */}
                  <div className="mt-8">
                    <a 
                      href="/demo-apk/app-debug.apk"
                      download
                      className="inline-flex items-center btn-secondary"
                    >
                      <Download className="h-5 w-5 mr-2" />
                      Download Android APK
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <Dashboard account={account} onDisconnect={handleDisconnect} />
          )}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-gray-600">
              <p>&copy; 2024 WalletConnect V2 DApp. Built with ❤️ using WalletConnect V2.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
