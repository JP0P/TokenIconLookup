import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Search, Link2, Lightbulb, ArrowRight, TriangleAlert, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { apiRequest } from "@/lib/queryClient";
import { contractAddressSchema, type ContractAddressInput, type TokenInfo, SUPPORTED_NETWORKS } from "@shared/schema";
import TokenResult from "./token-result";

const EXAMPLE_ADDRESSES = {
  // Native Tokens (no contract address needed)
  "ETH (Native)": { address: "", network: "ethereum" },
  "BTC (Native)": { address: "", network: "bitcoin" },
  "SOL (Native)": { address: "", network: "solana" },
  "BNB (Native)": { address: "", network: "binance-smart-chain" },
  "MATIC (Native)": { address: "", network: "polygon" },
  "AVAX (Native)": { address: "", network: "avalanche" },
  
  // Contract Tokens
  "USDC (Ethereum)": { address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", network: "ethereum" },
  "WETH (Ethereum)": { address: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2", network: "ethereum" },
  "USDC (Polygon)": { address: "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174", network: "polygon" },
  "WMATIC (Polygon)": { address: "0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270", network: "polygon" },
  "USDC (BSC)": { address: "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d", network: "binance-smart-chain" },
  "WBNB (BSC)": { address: "0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c", network: "binance-smart-chain" },
};

export default function TokenSearch() {
  const [tokenData, setTokenData] = useState<TokenInfo | null>(null);
  const [searchedAddress, setSearchedAddress] = useState<string>("");

  const form = useForm<ContractAddressInput>({
    resolver: zodResolver(contractAddressSchema),
    defaultValues: {
      address: "",
      network: "ethereum",
    },
  });

  const lookupMutation = useMutation({
    mutationFn: async (data: ContractAddressInput) => {
      const response = await apiRequest("POST", "/api/token/lookup", data);
      return response.json();
    },
    onSuccess: (data: TokenInfo) => {
      setTokenData(data);
      setSearchedAddress(form.getValues("address") || "");
    },
    onError: (error) => {
      console.error("Token lookup failed:", error);
      setTokenData(null);
    },
  });

  const onSubmit = (data: ContractAddressInput) => {
    lookupMutation.mutate(data);
  };

  const fillExample = (example: { address: string; network: string }) => {
    form.setValue("address", example.address);
    form.setValue("network", example.network as keyof typeof SUPPORTED_NETWORKS);
    form.clearErrors();
  };

  const clearResults = () => {
    setTokenData(null);
    setSearchedAddress("");
    lookupMutation.reset();
    form.reset();
  };

  return (
    <div className="space-y-8">
      {/* Search Section */}
      <Card>
        <CardContent className="p-4 sm:p-6 lg:p-8">
          <div className="text-center mb-6">
            <CardTitle className="text-2xl font-semibold text-gray-900 mb-2">
              Multi-Chain Token Lookup
            </CardTitle>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Select a blockchain network and enter a contract address to retrieve token information and icon from the CoinGecko API. 
              Leave the contract address blank to get the native token for the selected network (e.g., ETH for Ethereum, BTC for Bitcoin).
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="network"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Blockchain Network</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select network" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Object.entries(SUPPORTED_NETWORKS).map(([key, network]) => (
                            <SelectItem key={key} value={key}>
                              {network.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contract Address</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            placeholder="0x808507... or leave blank for native token"
                            className="font-mono text-sm pr-10"
                            {...field}
                            value={field.value || ""}
                          />
                          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                            <Link2 className="h-4 w-4 text-gray-400" />
                          </div>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-base"
                disabled={lookupMutation.isPending}
              >
                {lookupMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="mr-2 h-4 w-4" />
                    Lookup Token
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {/* Error State */}
      {lookupMutation.isError && (
        <Card className="border-red-200">
          <CardContent className="p-8">
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                <TriangleAlert className="h-8 w-8 text-red-600" />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold text-red-900 mb-2">Token Not Found</h3>
                <p className="text-sm text-red-700 mb-4 max-w-md">
                  {lookupMutation.error?.message || 
                   "The contract address could not be found or is invalid. Please check the address and try again."}
                </p>
                <Button
                  variant="destructive"
                  onClick={() => lookupMutation.reset()}
                  className="inline-flex items-center"
                >
                  Try Again
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Token Result */}
      {tokenData && (
        <TokenResult 
          token={tokenData} 
          contractAddress={searchedAddress}
          onSearchAnother={clearResults}
        />
      )}

      {/* Example Section */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <h4 className="text-lg font-semibold text-blue-900 mb-3 flex items-center">
            <Lightbulb className="mr-2 h-5 w-5 text-blue-600" />
            Example Tokens
          </h4>
          <div className="space-y-4">
            <div>
              <h5 className="text-sm font-medium text-blue-800 mb-2">Native Tokens (No Address Required)</h5>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
                {Object.entries(EXAMPLE_ADDRESSES).filter(([, example]) => !example.address).map(([token, example]) => (
                  <Button
                    key={token}
                    variant="outline"
                    className="h-auto p-3 bg-white border-blue-200 hover:border-blue-400 justify-between"
                    onClick={() => fillExample(example)}
                  >
                    <div className="text-left">
                      <p className="font-medium text-blue-900">{token}</p>
                      <code className="text-xs text-blue-700 font-mono">Native Token</code>
                    </div>
                    <ArrowRight className="h-4 w-4 text-blue-600" />
                  </Button>
                ))}
              </div>
            </div>
            
            <div>
              <h5 className="text-sm font-medium text-blue-800 mb-2">Contract Tokens</h5>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                {Object.entries(EXAMPLE_ADDRESSES).filter(([, example]) => example.address).map(([token, example]) => (
                  <Button
                    key={token}
                    variant="outline"
                    className="h-auto p-3 bg-white border-blue-200 hover:border-blue-400 justify-between"
                    onClick={() => fillExample(example)}
                  >
                    <div className="text-left">
                      <p className="font-medium text-blue-900">{token}</p>
                      <code className="text-xs text-blue-700 font-mono">
                        {example.address.slice(0, 10)}...{example.address.slice(-3)}
                      </code>
                    </div>
                    <ArrowRight className="h-4 w-4 text-blue-600" />
                  </Button>
                ))}
              </div>
            </div>
            
            <Alert>
              <AlertDescription className="text-blue-700">
                Native tokens are the main currency of each blockchain (e.g., ETH, BTC, SOL). Contract tokens have specific addresses. 
                The app supports 100+ networks including Ethereum, Bitcoin, Solana, Polygon, Arbitrum, and many more.
              </AlertDescription>
            </Alert>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
