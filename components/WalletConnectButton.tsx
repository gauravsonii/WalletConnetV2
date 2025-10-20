import { useState } from 'react'
import { Wallet, QrCode, Copy, ExternalLink } from 'lucide-react'

interface WalletConnectButtonProps {
  onConnect: (address: string) => void
  onDisconnect: () => void
  isConnected: boolean
  account?: string | null
  size?: 'default' | 'large'
}

export default function WalletConnectButton({ 
  onConnect, 
  onDisconnect, 
  isConnected, 
  account,
  size = 'default'
}: WalletConnectButtonProps) {
  const [isConnecting, setIsConnecting] = useState(false)
  const [showQR, setShowQR] = useState(false)

  const handleConnect = async () => {
    setIsConnecting(true)
    
    // Simulate connection process
    setTimeout(() => {
      // Mock wallet address - in real implementation, this would come from WalletConnect
      const mockAddress = '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6'
      onConnect(mockAddress)
      setIsConnecting(false)
    }, 2000)
  }

  const handleDisconnect = () => {
    onDisconnect()
  }

  const copyAddress = () => {
    if (account) {
      navigator.clipboard.writeText(account)
    }
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  if (isConnected && account) {
    return (
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-lg">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-sm font-medium">Connected</span>
        </div>
        <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
          <Wallet className="h-4 w-4 text-gray-600" />
          <span className="text-sm font-mono">{formatAddress(account)}</span>
          <button
            onClick={copyAddress}
            className="text-gray-500 hover:text-gray-700"
            title="Copy address"
          >
            <Copy className="h-4 w-4" />
          </button>
        </div>
        <button
          onClick={handleDisconnect}
          className="text-sm text-red-600 hover:text-red-700 font-medium"
        >
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <button
        onClick={handleConnect}
        disabled={isConnecting}
        className={`flex items-center justify-center space-x-2 ${
          size === 'large' 
            ? 'btn-primary text-lg px-8 py-4' 
            : 'btn-primary'
        } ${isConnecting ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {isConnecting ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            <span>Connecting...</span>
          </>
        ) : (
          <>
            <Wallet className="h-5 w-5" />
            <span>Connect Wallet</span>
          </>
        )}
      </button>

      {isConnecting && (
        <div className="text-center">
          <button
            onClick={() => setShowQR(!showQR)}
            className="text-sm text-walletconnect-blue hover:text-blue-600 flex items-center space-x-1 mx-auto"
          >
            <QrCode className="h-4 w-4" />
            <span>Show QR Code</span>
          </button>
        </div>
      )}

      {showQR && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-sm mx-4">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Scan QR Code
              </h3>
              <div className="bg-gray-100 p-8 rounded-lg mb-4">
                <QrCode className="h-32 w-32 mx-auto text-gray-400" />
                <p className="text-sm text-gray-600 mt-2">
                  Use your wallet app to scan this QR code
                </p>
              </div>
              <button
                onClick={() => setShowQR(false)}
                className="btn-secondary w-full"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
