import type { Address } from "viem";

// ERC-8004 Contract Addresses
// Source: Celo Build with AI Documentation
// https://docs.celo.org/build-on-celo/build-with-ai/8004

// Mainnet
export const ERC8004_IDENTITY_REGISTRY_MAINNET: Address =
  "0x8004A169FB4a3325136EB29fA0ceB6D2e539a432";
export const ERC8004_REPUTATION_REGISTRY_MAINNET: Address =
  "0x8004BAa17C55a88189AE136b182e5fdA19dE9b63";

// Sepolia Testnet
export const ERC8004_IDENTITY_REGISTRY_SEPOLIA: Address =
  "0x8004A818BFB912233c491871b3d84c89A494BD9e";
export const ERC8004_REPUTATION_REGISTRY_SEPOLIA: Address =
  "0x8004B663056A597Dffe9eCcC1965A193B7388713";

// Network selection
const isTestnet = process.env.CELO_NETWORK === "sepolia";

// Active registry addresses based on network
export const ERC8004_IDENTITY_REGISTRY: Address = isTestnet
  ? ERC8004_IDENTITY_REGISTRY_SEPOLIA
  : ERC8004_IDENTITY_REGISTRY_MAINNET;

export const ERC8004_REPUTATION_REGISTRY: Address = isTestnet
  ? ERC8004_REPUTATION_REGISTRY_SEPOLIA
  : ERC8004_REPUTATION_REGISTRY_MAINNET;
