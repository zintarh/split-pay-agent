import { IDENTITY_REGISTRY_ABI } from "../../../lib/abi/indentityAbi.js";
import { celoPublicClient } from "../../../lib/celo-client.js";
import { ERC8004_IDENTITY_REGISTRY } from "../../../lib/constants.js";
import { Address, encodeFunctionData, getAddress } from "viem";



export type AgentRegistrationParams = {
  wallet: Address;
  agentId: string;
  metadataURI: string;
  a2aEndpoint: string;
};

export function buildRegisterAgentTx(params: AgentRegistrationParams) {
  const to = ERC8004_IDENTITY_REGISTRY;
  const data = encodeFunctionData({
    abi: IDENTITY_REGISTRY_ABI,
    functionName: "register",
    args: [
      getAddress(params.wallet),
      params.agentId,
      params.metadataURI,
      params.a2aEndpoint,
    ],
  });

  return { to, data };
}

export async function getAgentByUsername(username: string): Promise<Address> {
  if (!username.startsWith("@")) {
    username = `@${username}`;
  }

  const wallet = await celoPublicClient.readContract({
    address: ERC8004_IDENTITY_REGISTRY,
    abi: IDENTITY_REGISTRY_ABI,
    functionName: "getAgentByUsername",
    args: [username],
  });

  return getAddress(wallet as Address);
}

