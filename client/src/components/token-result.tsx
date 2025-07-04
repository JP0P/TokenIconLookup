import { useState } from "react";
import { ExternalLink, FileText, TrendingUp, Copy, Check, Download, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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

  const downloadIcon = async (size: 'large' | 'small' | 'thumb' = 'large') => {
    try {
      // Clean filename for cross-platform compatibility
      const cleanSymbol = token.symbol.toLowerCase().replace(/[^a-z0-9]/g, '');
      const cleanName = token.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
      const filename = `${cleanSymbol}-${cleanName}-icon-${size}.png`;
      const imageUrl = token.image[size];
      
      // For mobile devices, open image in new tab for manual save
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      
      if (isMobile) {
        // On mobile, open the image in a new tab so users can save manually
        const newWindow = window.open(imageUrl, '_blank');
        if (newWindow) {
          toast({
            title: "Image Opened",
            description: "Tap and hold the image to save it to your device",
          });
        } else {
          toast({
            title: "Please Allow Popups",
            description: "Enable popups to download the icon",
            variant: "destructive",
          });
        }
        return;
      }

      // Desktop download with fetch
      try {
        const response = await fetch(imageUrl, {
          mode: 'no-cors',
        });
        
        // If no-cors fails, try with a proxy approach or direct link
        if (!response.ok || response.type === 'opaque') {
          throw new Error('CORS issue, falling back to direct link');
        }
        
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        
        toast({
          title: "Icon Downloaded",
          description: `${size.charAt(0).toUpperCase() + size.slice(1)} size icon has been saved`,
        });
      } catch (fetchError) {
        // Fallback: create download link directly to image URL
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = filename;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        toast({
          title: "Download Started",
          description: "If download didn't start, right-click the image to save",
        });
      }
    } catch (error) {
      console.error('Download error:', error);
      // Ultimate fallback - just open the image
      window.open(token.image[size], '_blank');
      toast({
        title: "Image Opened",
        description: "Right-click the image and select 'Save image as...'",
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
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-4 sm:px-6 py-6 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="flex flex-col items-center space-y-3">
            <div className="relative">
              <img
                src={token.image.large}
                alt={`${token.name} icon`}
                className="w-20 h-20 sm:w-16 sm:h-16 rounded-full shadow-lg border-2 border-white"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  // Fallback to small, then thumb if large fails
                  if (target.src === token.image.large && token.image.small) {
                    target.src = token.image.small;
                  } else if (token.image.thumb) {
                    target.src = token.image.thumb;
                  }
                }}
              />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
            </div>
            <div className="flex flex-col space-y-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => downloadIcon('large')}
                className="bg-white hover:bg-blue-50 border-blue-200 hover:border-blue-300 text-blue-700 hover:text-blue-800 text-xs px-3 py-1.5 h-auto font-medium shadow-sm"
              >
                <Download className="w-3 h-3 mr-1.5" />
                Save Icon (Large)
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs px-2 py-1 h-auto text-gray-600 hover:text-gray-800"
                  >
                    Other Sizes
                    <ChevronDown className="w-3 h-3 ml-1" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuItem onClick={() => downloadIcon('small')}>
                    <Download className="w-3 h-3 mr-2" />
                    Small (64x64)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => downloadIcon('thumb')}>
                    <Download className="w-3 h-3 mr-2" />
                    Thumbnail (24x24)
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="text-xs px-2 py-1 h-auto text-gray-600 hover:text-gray-800"
              >
                <a
                  href={token.image.large}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center"
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  View Full Size
                </a>
              </Button>
            </div>
          </div>
          <div className="text-center sm:text-left">
            <h3 className="text-2xl sm:text-2xl font-bold text-gray-900">{token.name}</h3>
            <p className="text-lg sm:text-lg text-gray-600 font-medium">{token.symbol}</p>
          </div>
        </div>
      </div>

      {/* Token Details */}
      <CardContent className="p-4 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
          <div className="flex flex-col space-y-3">
            <Button asChild className="w-full h-12">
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
              className="w-full h-12 flex items-center justify-center space-x-2"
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
