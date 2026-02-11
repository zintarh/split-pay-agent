---
name: split-pay
description: Autonomous bill splitting and expense settlement agent. This agent is responsible for splitting bills and expenses between multiple parties and settling the payments.
version: 0.1.0
author: ""
---

# Split Pay Agent Skill

## Overview
This skill enables the agent to parse receipts, identify parties, and initiate payment requests for bill splitting.

## When to Use
- User provides a receipt/bill photo
- User wants to split expenses with friends
- User mentions "@username" for payment requests

## Scripts

### parser.ts
**Purpose**: Converts receipt photos into structured JSON bills (items/prices)
**Location**: `skills/split-pay/scripts/parser.ts`
**Library**: `openai` (GPT-4o)
**Input**: Base64 image or image file path
**Output**: `{ items: Array<{name, price, quantity}>, total: number, currency: string }`

### identity.ts
**Purpose**: Looks up user's @username on Celo to find their Agent ID
**Location**: `skills/split-pay/scripts/identity.ts`
**Library**: `@chaoschain/sdk`, `viem`
**Input**: `username: string` (e.g., "@bob")
**Output**: `Address` (wallet address)

### x402-pay.ts
**Purpose**: Sends "Payment Required" signal to another agent
**Location**: `skills/split-pay/scripts/x402-pay.ts`
**Library**: `thirdweb/x402`
**Input**: `{ payer: Address, payee: Address, amount: number, currency: string, memo?: string }`
**Output**: Transaction hash or payment request ID

## Workflow
1. Parse receipt → Extract items and prices
2. Identify parties → Lookup @usernames → Get wallet addresses
3. Calculate splits → Divide items/prices among parties
4. Send payment requests → Use x402 protocol to request payments

## Environment Variables
- `OPENAI_API_KEY`: For receipt parsing
- `CHAOSCHAIN_API_KEY`: For identity lookup
- `AGENT_PRIVATE_KEY`: Agent's wallet private key
- `RPC_URL`: Celo RPC endpoint (default: https://forno.celo.org)
