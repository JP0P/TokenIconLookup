import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Token information schema for API responses
export const tokenInfoSchema = z.object({
  id: z.string(),
  name: z.string(),
  symbol: z.string(),
  image: z.object({
    thumb: z.string(),
    small: z.string(),
    large: z.string(),
  }),
  market_cap_rank: z.number().nullable(),
  categories: z.array(z.string()).optional(),
  contract_address: z.string(),
  last_updated: z.string(),
  description: z.object({
    en: z.string(),
  }).optional(),
  links: z.object({
    homepage: z.array(z.string()).optional(),
    blockchain_site: z.array(z.string()).optional(),
  }).optional(),
  network: z.string().optional(),
  networkName: z.string().optional(),
});

export type TokenInfo = z.infer<typeof tokenInfoSchema>;

// Supported blockchain networks
export const SUPPORTED_NETWORKS = {
  ethereum: { name: "Ethereum", platform: "ethereum" },
  "binance-smart-chain": { name: "Binance Smart Chain", platform: "binance-smart-chain" },
  polygon: { name: "Polygon", platform: "polygon-pos" },
  avalanche: { name: "Avalanche", platform: "avalanche" },
  fantom: { name: "Fantom", platform: "fantom" },
  arbitrum: { name: "Arbitrum", platform: "arbitrum-one" },
  optimism: { name: "Optimism", platform: "optimistic-ethereum" },
  solana: { name: "Solana", platform: "solana" },
} as const;

export type NetworkKey = keyof typeof SUPPORTED_NETWORKS;

// Contract address validation schema with network support
export const contractAddressSchema = z.object({
  address: z.string()
    .min(1, "Contract address is required")
    .refine((addr) => {
      // Ethereum-style addresses (0x...)
      if (addr.startsWith("0x")) {
        return /^0x[a-fA-F0-9]{40}$/.test(addr);
      }
      // Solana addresses (base58, 32-44 characters)
      if (/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(addr)) {
        return true;
      }
      return false;
    }, "Invalid contract address format"),
  network: z.enum(["ethereum", "binance-smart-chain", "polygon", "avalanche", "fantom", "arbitrum", "optimism", "solana"]),
});

export type ContractAddressInput = z.infer<typeof contractAddressSchema>;
