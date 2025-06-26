import { Coins } from "lucide-react";
import TokenSearch from "@/components/token-search";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Coins className="text-white w-4 h-4" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900">Multi-Chain Token Lookup</h1>
            </div>
            <div className="text-sm text-gray-500">
              Powered by <span className="font-medium text-gray-700">CoinGecko API</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <TokenSearch />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-sm text-gray-600">
              Data provided by{" "}
              <a
                href="https://coingecko.com"
                className="text-blue-600 hover:text-blue-700 font-medium"
                target="_blank"
                rel="noopener noreferrer"
              >
                CoinGecko API
              </a>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <a href="#" className="hover:text-gray-900 transition-colors duration-200">
                Privacy
              </a>
              <a href="#" className="hover:text-gray-900 transition-colors duration-200">
                Terms
              </a>
              <a href="#" className="hover:text-gray-900 transition-colors duration-200">
                API Docs
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
