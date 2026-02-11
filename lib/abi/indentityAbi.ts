import type { Abi } from "viem";

export const IDENTITY_REGISTRY_ABI = [
  {
    type: "function",
    name: "register",
    stateMutability: "nonpayable",
    inputs: [
      { name: "wallet", type: "address" },
      { name: "agentId", type: "string" },
      { name: "metadataURI", type: "string" },
      { name: "a2aEndpoint", type: "string" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "getAgentByUsername",
    stateMutability: "view",
    inputs: [{ name: "username", type: "string" }],
    outputs: [{ name: "wallet", type: "address" }],
  },
] as const satisfies Abi;