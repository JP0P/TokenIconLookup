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
});

export type TokenInfo = z.infer<typeof tokenInfoSchema>;

// Contract address validation schema
export const contractAddressSchema = z.object({
  address: z.string()
    .regex(/^0x[a-fA-F0-9]{40}$/, "Invalid Ethereum contract address format")
    .min(42, "Contract address must be 42 characters")
    .max(42, "Contract address must be 42 characters"),
});

export type ContractAddressInput = z.infer<typeof contractAddressSchema>;
