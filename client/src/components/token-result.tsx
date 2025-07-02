import { useState } from "react";
import { ExternalLink, FileText, TrendingUp, Copy, Check, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import type { TokenInfo } from "@shared/schema";

interface TokenResultProps {
  token: TokenInfo;
  contractAddress: string;
  onSearchAnother: () => void;
}

export default function TokenResult({ token, contractAddress, onSearchAnother }: TokenResultProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(contractAddress);
      setCopied(true);
      toast({
        title: "Address Copied",
        description: "Contract address has been copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Unable to copy address to clipboard",
        variant: "destructive",
      });
    }
  };

  const downloadIcon = async () => {
    try {
      const response = await fetch(token.image.large);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${token.symbol.toLowerCase()}-${token.name.toLowerCase().replace(/\s+/g, '-')}-icon.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast({
        title: "Icon Downloaded",
        description: "Token icon has been downloaded to your device",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Unable to download the icon",
        variant: "destructive",
      });
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return 'Unknown';
    }
  };

  return (
    <Card className="overflow-hidden">
      {/* Token Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-6 border-b border-gray-200">
        <div className="flex items-center space-x-4">
          <div className="relative group">
            <img
              src={token.image.large}
              alt={`${token.name} icon`}
              className="w-16 h-16 rounded-full shadow-lg border-2 border-white"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = token.image.small || token.image.thumb;
              }}
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
              <Check className="w-3 h-3 text-white" />
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={downloadIcon}
              className="absolute -top-1 -left-1 w-6 h-6 p-0 bg-white hover:bg-gray-50 border border-gray-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm"
              title="Download icon"
            >
              <Download className="w-3 h-3 text-gray-600" />
            </Button>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">{token.name}</h3>
            <p className="text-lg text-gray-600 font-medium">{token.symbol}</p>
          </div>
        </div>
      </div>

      {/* Token Details */}
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Contract Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900 flex items-center">
              <FileText className="mr-2 h-5 w-5 text-blue-600" />
              Contract Details
            </h4>

            <div className="space-y-3">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-500 mb-1">Contract Address</span>
                <div className="flex items-center space-x-2">
                  <code className="bg-gray-100 px-3 py-2 rounded text-sm font-mono text-gray-800 flex-1 truncate">
                    {contractAddress}
                  </code>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={copyAddress}
                    className="p-2 h-auto"
                    title="Copy address"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4 text-gray-500" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-500 mb-1">Network</span>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                  <span className="text-sm text-gray-800">
                    {token.networkName || "Unknown Network"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Token Statistics */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-900 flex items-center">
              <TrendingUp className="mr-2 h-5 w-5 text-green-600" />
              Token Information
            </h4>

            <div className="space-y-3">
              {token.market_cap_rank && (
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-500">Market Cap Rank</span>
                  <span className="text-sm text-gray-800 font-medium">#{token.market_cap_rank}</span>
                </div>
              )}

              {token.categories && token.categories.length > 0 && (
                <div className="flex justify-between items-start">
                  <span className="text-sm font-medium text-gray-500">Categories</span>
                  <div className="flex flex-wrap gap-1 max-w-48">
                    {token.categories.slice(0, 3).map((category) => (
                      <Badge key={category} variant="secondary" className="text-xs">
                        {category}
                      </Badge>
                    ))}
                    {token.categories.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{token.categories.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-500">Last Updated</span>
                <span className="text-sm text-gray-800">{formatDate(token.last_updated)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
            <Button asChild className="flex-1">
              <a
                href={`https://www.coingecko.com/en/coins/${token.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2"
              >
                <ExternalLink className="h-4 w-4" />
                <span>View on CoinGecko</span>
              </a>
            </Button>
            <Button
              variant="outline"
              onClick={onSearchAnother}
              className="flex-1 flex items-center justify-center space-x-2"
            >
              <FileText className="h-4 w-4" />
              <span>Search Another Token</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
