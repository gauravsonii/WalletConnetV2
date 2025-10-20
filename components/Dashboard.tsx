import { useState } from 'react'
import { 
  Wallet, 
  Send, 
  Download, 
  Settings, 
  Activity, 
  Copy, 
  ExternalLink,
  LogOut,
  QrCode
} from 'lucide-react'

interface DashboardProps {
  account: string | null
  onDisconnect: () => void
}

export default function Dashboard({ account, onDisconnect }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('overview')
  const [showQR, setShowQR] = useState(false)

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const copyAddress = () => {
    if (account) {
      navigator.clipboard.writeText(account)
    }
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'send', label: 'Send', icon: Send },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="card mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-walletconnect-blue rounded-full flex items-center justify-center">
              <Wallet className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Wallet Dashboard</h2>
              <p className="text-gray-600">Connected to WalletConnect V2</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowQR(true)}
              className="btn-secondary flex items-center space-x-2"
            >
              <QrCode className="h-4 w-4" />
              <span>Show QR</span>
            </button>
            <button
              onClick={onDisconnect}
              className="text-red-600 hover:text-red-700 flex items-center space-x-2"
            >
              <LogOut className="h-4 w-4" />
              <span>Disconnect</span>
            </button>
          </div>
        </div>
      </div>

      {/* Account Info */}
      <div className="card mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Wallet Address
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={account || ''}
                readOnly
                className="input-field font-mono text-sm"
              />
              <button
                onClick={copyAddress}
                className="text-gray-500 hover:text-gray-700"
                title="Copy address"
              >
                <Copy className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Network
            </label>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-900">Ethereum Mainnet</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="card">
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-walletconnect-blue text-walletconnect-blue'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px]">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Account Overview</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">0.00 ETH</div>
                  <div className="text-sm text-gray-600">Balance</div>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">0</div>
                  <div className="text-sm text-gray-600">Transactions</div>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">0</div>
                  <div className="text-sm text-gray-600">NFTs</div>
                </div>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Welcome to WalletConnect V2!</h4>
                <p className="text-blue-700 text-sm">
                  You're now connected to the WalletConnect V2 DApp. This is a demo application 
                  showcasing the capabilities of WalletConnect V2 integration.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'send' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Send Transaction</h3>
              <div className="max-w-md space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    To Address
                  </label>
                  <input
                    type="text"
                    placeholder="0x..."
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount (ETH)
                  </label>
                  <input
                    type="number"
                    placeholder="0.0"
                    step="0.001"
                    className="input-field"
                  />
                </div>
                <button className="btn-primary w-full">
                  Send Transaction
                </button>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div>
                    <div className="font-medium text-gray-900">Network</div>
                    <div className="text-sm text-gray-600">Ethereum Mainnet</div>
                  </div>
                  <button className="text-walletconnect-blue hover:text-blue-600">
                    Change
                  </button>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div>
                    <div className="font-medium text-gray-900">Auto-connect</div>
                    <div className="text-sm text-gray-600">Automatically connect on page load</div>
                  </div>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-walletconnect-blue">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white transition translate-x-6" />
                  </button>
                </div>
                <div className="flex items-center justify-between py-3">
                  <div>
                    <div className="font-medium text-gray-900">Download APK</div>
                    <div className="text-sm text-gray-600">Get the Android app</div>
                  </div>
                  <a
                    href="/demo-apk/app-debug.apk"
                    download
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* QR Code Modal */}
      {showQR && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-sm mx-4">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                WalletConnect QR Code
              </h3>
              <div className="bg-gray-100 p-8 rounded-lg mb-4">
                <QrCode className="h-32 w-32 mx-auto text-gray-400" />
                <p className="text-sm text-gray-600 mt-2">
                  Share this QR code to connect another device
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
