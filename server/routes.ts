import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { contractAddressSchema, tokenInfoSchema, SUPPORTED_NETWORKS, searchSuggestionSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Token lookup endpoint
  app.post("/api/token/lookup", async (req, res) => {
    try {
      // Validate the request data
      const { address, network, searchById } = contractAddressSchema.parse(req.body);
      
      // Get the network configuration
      const networkConfig = SUPPORTED_NETWORKS[network as keyof typeof SUPPORTED_NETWORKS];
      
      let coingeckoUrl: string;
      let isNativeToken = false;
      
      // Handle search by CoinGecko ID (from search suggestions)
      if (searchById && address) {
        coingeckoUrl = `https://api.coingecko.com/api/v3/coins/${address}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`;
      }
      // Determine if this is a native token lookup (no address provided)
      else if (!address || address.trim() === "") {
        // Use the native coin ID for this network
        const nativeCoinId = networkConfig.native_coin_id;
        coingeckoUrl = `https://api.coingecko.com/api/v3/coins/${nativeCoinId}`;
        isNativeToken = true;
      } else {
        // Use the contract address lookup
        const platformId = networkConfig.platform;
        coingeckoUrl = `https://api.coingecko.com/api/v3/coins/${platformId}/contract/${address!.toLowerCase()}`;
      }
      
      const response = await fetch(coingeckoUrl, {
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'Token-Lookup-App/1.0',
        },
      });

      if (!response.ok) {
        if (response.status === 404) {
          const errorMessage = isNativeToken 
            ? "Native token not found for this network." 
            : "Token not found. Please verify the contract address is correct.";
          return res.status(404).json({ 
            message: errorMessage 
          });
        }
        if (response.status === 429) {
          return res.status(429).json({ 
            message: "Rate limit exceeded. Please try again in a moment." 
          });
        }
        throw new Error(`CoinGecko API error: ${response.status} ${response.statusText}`);
      }

      const tokenData = await response.json();
      
      // Validate the response data
      const validatedToken = tokenInfoSchema.parse({
        id: tokenData.id,
        name: tokenData.name,
        symbol: tokenData.symbol.toUpperCase(),
        image: tokenData.image,
        market_cap_rank: tokenData.market_cap_rank,
        categories: tokenData.categories || [],
        contract_address: searchById ? `Search Result: ${tokenData.name}` : (isNativeToken ? `Native ${networkConfig.name} Token` : address),
        last_updated: tokenData.last_updated,
        description: tokenData.description,
        links: tokenData.links,
      });

      // Add network information to the response
      const responseData = {
        ...validatedToken,
        network: network,
        networkName: networkConfig.name,
        isNativeToken: isNativeToken,
        searchById: searchById || false,
      };

      res.json(responseData);
    } catch (error) {
      console.error('Token lookup error:', error);
      
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid contract address format",
          errors: error.errors 
        });
      }
      
      if (error instanceof Error && error.message.includes('CoinGecko API error')) {
        return res.status(502).json({ 
          message: "Unable to fetch token data. Please try again later." 
        });
      }
      
      res.status(500).json({ 
        message: "An unexpected error occurred while fetching token information." 
      });
    }
  });

  // Search suggestions endpoint
  app.get("/api/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      
      if (!query || query.trim().length < 2) {
        return res.json({ coins: [] });
      }
      
      const searchUrl = `https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(query.trim())}`;
      
      const response = await fetch(searchUrl);
      
      if (!response.ok) {
        throw new Error(`CoinGecko API error: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Validate and transform the response
      const coins = data.coins?.slice(0, 10).map((coin: any) => ({
        id: coin.id,
        name: coin.name,
        symbol: coin.symbol,
        thumb: coin.thumb,
        market_cap_rank: coin.market_cap_rank,
      })) || [];
      
      // Validate each coin suggestion
      const validatedCoins = coins.filter((coin: any) => {
        try {
          searchSuggestionSchema.parse(coin);
          return true;
        } catch {
          return false;
        }
      });
      
      res.json({ coins: validatedCoins });
    } catch (error) {
      console.error('Search error:', error);
      res.status(500).json({ 
        message: "An error occurred while searching for tokens.",
        coins: []
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
