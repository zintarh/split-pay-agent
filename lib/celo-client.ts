import { createPublicClient, createWalletClient, http } from "viem";
import { celo } from "viem/chains";

const RPC_URL = process.env.RPC_URL ?? "";

export const celoPublicClient = createPublicClient({
  chain: celo,
  transport: http(RPC_URL),
}) as any;

export function createCeloWalletClient(account: `0x${string}`) {
  return createWalletClient({
    chain: celo,
    account,
    transport: http(RPC_URL),
  }) as any;
}

