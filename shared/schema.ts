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
  // Major Layer 1 Networks
  ethereum: { name: "Ethereum", platform: "ethereum", native_coin_id: "ethereum" },
  bitcoin: { name: "Bitcoin", platform: "bitcoin", native_coin_id: "bitcoin" },
  solana: { name: "Solana", platform: "solana", native_coin_id: "solana" },
  "binance-smart-chain": { name: "Binance Smart Chain", platform: "binance-smart-chain", native_coin_id: "binancecoin" },
  cardano: { name: "Cardano", platform: "cardano", native_coin_id: "cardano" },
  avalanche: { name: "Avalanche", platform: "avalanche", native_coin_id: "avalanche-2" },
  polygon: { name: "Polygon", platform: "polygon-pos", native_coin_id: "matic-network" },
  fantom: { name: "Fantom", platform: "fantom", native_coin_id: "fantom" },
  cosmos: { name: "Cosmos", platform: "cosmos", native_coin_id: "cosmos" },
  tron: { name: "TRON", platform: "tron", native_coin_id: "tron" },
  polkadot: { name: "Polkadot", platform: "polkadot", native_coin_id: "polkadot" },
  kusama: { name: "Kusama", platform: "kusama", native_coin_id: "kusama" },
  near: { name: "NEAR Protocol", platform: "near-protocol", native_coin_id: "near" },
  algorand: { name: "Algorand", platform: "algorand", native_coin_id: "algorand" },
  stellar: { name: "Stellar", platform: "stellar", native_coin_id: "stellar" },
  xrp: { name: "XRP Ledger", platform: "xrp", native_coin_id: "ripple" },
  monero: { name: "Monero", platform: "monero", native_coin_id: "monero" },
  litecoin: { name: "Litecoin", platform: "litecoin", native_coin_id: "litecoin" },
  "bitcoin-cash": { name: "Bitcoin Cash", platform: "bitcoin-cash", native_coin_id: "bitcoin-cash" },
  dogecoin: { name: "Dogecoin", platform: "dogecoin", native_coin_id: "dogecoin" },
  zcash: { name: "Zcash", platform: "zcash", native_coin_id: "zcash" },
  dash: { name: "Dash", platform: "dash", native_coin_id: "dash" },
  "ethereum-classic": { name: "Ethereum Classic", platform: "ethereum-classic", native_coin_id: "ethereum-classic" },
  terra: { name: "Terra", platform: "terra", native_coin_id: "terra-luna-2" },
  osmosis: { name: "Osmosis", platform: "osmosis", native_coin_id: "osmosis" },
  hedera: { name: "Hedera", platform: "hedera-hashgraph", native_coin_id: "hedera-hashgraph" },
  flow: { name: "Flow", platform: "flow", native_coin_id: "flow" },
  tezos: { name: "Tezos", platform: "tezos", native_coin_id: "tezos" },
  elrond: { name: "MultiversX", platform: "elrond", native_coin_id: "elrond-erd-2" },
  harmony: { name: "Harmony", platform: "harmony", native_coin_id: "harmony" },
  waves: { name: "Waves", platform: "waves", native_coin_id: "waves" },
  icp: { name: "Internet Computer", platform: "internet-computer", native_coin_id: "internet-computer" },
  theta: { name: "Theta", platform: "theta", native_coin_id: "theta-token" },
  vechain: { name: "VeChain", platform: "vechain", native_coin_id: "vechain" },
  filecoin: { name: "Filecoin", platform: "filecoin", native_coin_id: "filecoin" },
  eos: { name: "EOS", platform: "eos", native_coin_id: "eos" },
  neo: { name: "NEO", platform: "neo", native_coin_id: "neo" },
  iota: { name: "IOTA", platform: "iota", native_coin_id: "iota" },
  kava: { name: "Kava", platform: "kava", native_coin_id: "kava" },
  secret: { name: "Secret Network", platform: "secret", native_coin_id: "secret" },
  injective: { name: "Injective", platform: "injective-protocol", native_coin_id: "injective-protocol" },
  celo: { name: "Celo", platform: "celo", native_coin_id: "celo" },
  zilliqa: { name: "Zilliqa", platform: "zilliqa", native_coin_id: "zilliqa" },
  cronos: { name: "Cronos", platform: "cronos", native_coin_id: "crypto-com-chain" },
  gnosis: { name: "Gnosis", platform: "gnosis", native_coin_id: "gnosis" },
  moonbeam: { name: "Moonbeam", platform: "moonbeam", native_coin_id: "moonbeam" },
  moonriver: { name: "Moonriver", platform: "moonriver", native_coin_id: "moonriver" },
  aurora: { name: "Aurora", platform: "aurora", native_coin_id: "aurora-near" },
  evmos: { name: "Evmos", platform: "evmos", native_coin_id: "evmos" },
  kujira: { name: "Kujira", platform: "kujira", native_coin_id: "kujira" },
  neutron: { name: "Neutron", platform: "neutron", native_coin_id: "neutron" },
  sei: { name: "Sei", platform: "sei-v2", native_coin_id: "sei-network" },
  aptos: { name: "Aptos", platform: "aptos", native_coin_id: "aptos" },
  sui: { name: "Sui", platform: "sui", native_coin_id: "sui" },
  starknet: { name: "Starknet", platform: "starknet", native_coin_id: "starknet" },
  ton: { name: "TON", platform: "the-open-network", native_coin_id: "the-open-network" },
  
  // Layer 2 Networks
  optimism: { name: "Optimism", platform: "optimistic-ethereum", native_coin_id: "ethereum" },
  arbitrum: { name: "Arbitrum One", platform: "arbitrum-one", native_coin_id: "ethereum" },
  "arbitrum-nova": { name: "Arbitrum Nova", platform: "arbitrum-nova", native_coin_id: "ethereum" },
  base: { name: "Base", platform: "base", native_coin_id: "ethereum" },
  zksync: { name: "zkSync Era", platform: "zksync", native_coin_id: "ethereum" },
  "polygon-zkevm": { name: "Polygon zkEVM", platform: "polygon-zkevm", native_coin_id: "ethereum" },
  linea: { name: "Linea", platform: "linea", native_coin_id: "ethereum" },
  scroll: { name: "Scroll", platform: "scroll", native_coin_id: "ethereum" },
  mantle: { name: "Mantle", platform: "mantle", native_coin_id: "mantle" },
  blast: { name: "Blast", platform: "blast", native_coin_id: "ethereum" },
  mode: { name: "Mode", platform: "mode", native_coin_id: "ethereum" },
  metis: { name: "Metis", platform: "metis-andromeda", native_coin_id: "metis-token" },
  boba: { name: "Boba Network", platform: "boba", native_coin_id: "ethereum" },
  immutable: { name: "Immutable X", platform: "immutable", native_coin_id: "immutable-x" },
  loopring: { name: "Loopring", platform: "loopring", native_coin_id: "ethereum" },
  zora: { name: "Zora", platform: "zora", native_coin_id: "ethereum" },
  degen: { name: "Degen", platform: "degen", native_coin_id: "degen-base" },
  taiko: { name: "Taiko", platform: "taiko", native_coin_id: "taiko" },
  fraxtal: { name: "Fraxtal", platform: "fraxtal", native_coin_id: "ethereum" },
  manta: { name: "Manta Pacific", platform: "manta-pacific", native_coin_id: "ethereum" },
  
  // Gaming & Sidechains
  ronin: { name: "Ronin", platform: "ronin", native_coin_id: "ronin" },
  klaytn: { name: "Klaytn", platform: "klaytn", native_coin_id: "klay-token" },
  oasis: { name: "Oasis Network", platform: "oasis", native_coin_id: "oasis-network" },
  skale: { name: "SKALE", platform: "skale", native_coin_id: "skale" },
  palm: { name: "Palm", platform: "palm", native_coin_id: "ethereum" },
  
  // Parachains & Substrate
  astar: { name: "Astar", platform: "astar", native_coin_id: "astar" },
  shiden: { name: "Shiden", platform: "shiden", native_coin_id: "shiden" },
  acala: { name: "Acala", platform: "acala", native_coin_id: "acala" },
  karura: { name: "Karura", platform: "karura", native_coin_id: "karura" },
  parallel: { name: "Parallel", platform: "parallel", native_coin_id: "parallel-finance" },
  bifrost: { name: "Bifrost", platform: "bifrost", native_coin_id: "bifrost-native-coin" },
  
  // Other Networks
  zetachain: { name: "ZetaChain", platform: "zetachain", native_coin_id: "zetachain" },
  wanchain: { name: "Wanchain", platform: "wanchain", native_coin_id: "wanchain" },
  icon: { name: "ICON", platform: "icon", native_coin_id: "icon" },
  nem: { name: "NEM", platform: "nem", native_coin_id: "nem" },
  qtum: { name: "Qtum", platform: "qtum", native_coin_id: "qtum" },
  komodo: { name: "Komodo", platform: "komodo", native_coin_id: "komodo" },
  lisk: { name: "Lisk", platform: "lisk", native_coin_id: "lisk" },
  nano: { name: "Nano", platform: "nano", native_coin_id: "nano" },
  hive: { name: "Hive", platform: "hive", native_coin_id: "hive" },
  bitshares: { name: "BitShares", platform: "bitshares", native_coin_id: "bitshares" },
  thorchain: { name: "THORChain", platform: "thorchain", native_coin_id: "thorchain" },
  shibarium: { name: "Shibarium", platform: "shibarium", native_coin_id: "bone-shibaswap" },
  celestia: { name: "Celestia", platform: "celestia", native_coin_id: "celestia" },
  songbird: { name: "Songbird", platform: "songbird", native_coin_id: "songbird" },
  flare: { name: "Flare", platform: "flare-network", native_coin_id: "flare-networks" },
  syscoin: { name: "Syscoin", platform: "syscoin", native_coin_id: "syscoin" },
  fuse: { name: "Fuse", platform: "fuse", native_coin_id: "fuse-network-token" },
  findora: { name: "Findora", platform: "findora", native_coin_id: "findora" },
  ontology: { name: "Ontology", platform: "ontology", native_coin_id: "ontology" },
  neon: { name: "Neon EVM", platform: "neon", native_coin_id: "neon" },
  rootstock: { name: "Rootstock", platform: "rootstock", native_coin_id: "rootstock" },
  liquid: { name: "Liquid Network", platform: "liquid", native_coin_id: "bitcoin" },
} as const;

export type NetworkKey = keyof typeof SUPPORTED_NETWORKS;

// Contract address validation schema with network support
export const contractAddressSchema = z.object({
  address: z.string()
    .optional()
    .refine((addr) => {
      // Allow empty/undefined for native tokens
      if (!addr || addr.trim() === "") return true;
      
      // Ethereum-style addresses (0x...)
      if (addr.startsWith("0x")) {
        return /^0x[a-fA-F0-9]{40}$/.test(addr);
      }
      // Solana addresses (base58, 32-44 characters)
      if (/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(addr)) {
        return true;
      }
      // Bitcoin addresses (various formats)
      if (/^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$/.test(addr) || // Legacy P2PKH/P2SH
          /^bc1[a-z0-9]{39,59}$/.test(addr)) { // Bech32
        return true;
      }
      // CoinGecko token IDs (for search suggestions)
      if (/^[a-z0-9-]+$/.test(addr)) {
        return true;
      }
      return false;
    }, "Invalid contract address format"),
  network: z.string().refine((val): val is NetworkKey => 
    val in SUPPORTED_NETWORKS, 
    "Unsupported network"
  ),
  searchById: z.boolean().optional(),
});

export type ContractAddressInput = z.infer<typeof contractAddressSchema>;

// Search suggestions schema
export const searchSuggestionSchema = z.object({
  id: z.string(),
  name: z.string(),
  symbol: z.string(),
  thumb: z.string(),
  market_cap_rank: z.number().nullable(),
});

export type SearchSuggestion = z.infer<typeof searchSuggestionSchema>;
