<div align="center">
<img src=".github/assets/nest-readme.svg" alt="Nest — Shared treasury. Clear every balance." width="100%">

**[Live application](https://nestarc.xyz)** · **[Documentation](https://docs.nestarc.xyz/)** · **[Technical status](docs/circle-alliance-technical-status.md)**
</div>

## 1. Project overview

Nest is an independently developed shared-finance and treasury application for groups, teams, and communities on Arc. It combines shared expense records, wallet-to-wallet USDC settlement, and a separate pooled-treasury implementation.

**Status as of 2026-11-23:** ExpenseManager deployment and selected reads are verified on Arc Mainnet and Testnet. Treasury V3 and Bridge Registry deployments and selected reads are verified on Testnet; their Mainnet addresses are not configured in the checked defaults. Funded payment, bridge, and wallet-restoration flows have **not** been verified end to end in this review. Nest is not represented as a registered company, regulated financial institution, independently audited protocol, or production-ready service.

## 2. What Nest does

- Organizes groups into shared rooms/workspaces with wallet-based membership.
- Records expenses and participant shares, displays obligations, and coordinates settlement.
- Settles recorded shares in USDC from the debtor's wallet directly to the expense payer.
- Implements treasury deposits, payment proposals, recurring payments, milestone escrow, and delegated budgets in a separate contract.
- Integrates wallet connections, Privy email wallets, legacy Circle wallet support, and provider-dependent USDC bridging.

Recording an expense does not transfer funds or prove an underlying purchase. A direct transfer does not automatically clear expense shares. Treasury deposits enter a workspace-accounted balance in a shared contract, not a separate wallet or investment share for each group.

## 3. Current product capabilities

| Capability | Current implementation | Verification boundary |
| --- | --- | --- |
| Shared expenses, membership, settlement | ExpenseManager contract and app screens | Code and selected reads verified on both Arc networks; funded flows unverified |
| Member/group funding | Treasury V3 USDC deposits | Testnet contract/read verification; no configured Mainnet deployment |
| Treasury permissions and payment proposals | Owner/manager/member roles and configurable approval threshold | Local test source exists; not universally multisig-controlled |
| Recurring payouts, escrow, budgets | Treasury V3 contract and treasury screen | Testnet deployment; permission and funded-flow acceptance outstanding |
| Batch settlement and credit | Experimental Business V2 contract and selected dedicated-screen actions | Deployment and end-to-end verification not established; not treasury batch payroll |
| Cross-chain USDC | Circle App Kit and LI.FI execution paths | Route/provider dependent; no bridge delivery exercised in this review |
| Email accounts | Native Privy EVM creation/restoration; separate legacy Circle support | Hosted settings, OTP completion and restoration unverified here |
| Receipts and history | Arc event reads plus optional account/bridge caches | Cached or registry-submitted metadata is not independently verified delivery evidence |

See the [feature verification matrix](docs/circle-alliance-technical-status.md#b-feature-verification) for evidence and blockers.

## 4. Arc Mainnet and Testnet status

Fresh read-only checks on **2026-11-23 UTC** verified the following canonical deployments. No funds were moved.

| Contract | Arc Testnet · 5042002 | Arc Mainnet · 5042 |
| --- | --- | --- |
| ExpenseManager | `0x709cbad88162b999882788155cde79ade46a6d42` — code/read checks passed | Same numeric address, separate state — code/read checks passed |
| NestTreasuryV3 | `0x1173776512ae96af2a480a8a1898df8582489425` — code/read checks passed | Not configured in checked defaults |
| NestBridgeRegistry | `0x2dd392fc3f6b10e5520c309164216351f4f7c27b` — code/read checks passed | Not configured in checked defaults |
| NestBusinessV2 | Optional environment configuration; deployment not established | Optional environment configuration; deployment not established |

The existing Mainnet ExpenseManager deployment receipt was independently checked: successful creation at block **21,213,840**, transaction `0xd367e5453d125232831614154cf2c3621886a2ff71ca3a0ddc7914d0ba1c36e7`. This is **deployment evidence, not a successful user payment**. Code is absent at the Testnet Treasury/Registry addresses on Mainnet; do not reuse those addresses there.

The live website is available, but website availability does not establish all Mainnet features are operational. Source defaults permit Mainnet ExpenseManager writes with runtime safeguards; actual funded user-flow success remains unverified. Hosted build-time overrides and provider configuration were not independently established. [Evidence and scope](docs/circle-alliance-technical-status.md#a-network-status).

## 5. Circle integrations

| Product | Actual use | Limits |
| --- | --- | --- |
| USDC | Expense settlement, direct payments and treasury token accounting | Arc ERC-20 interface checked; funded product flows unverified |
| User-Controlled Wallets | Legacy Circle OTP/social sessions, wallet challenges, contract execution and signing | Not the current new-email wallet provider; hosted operation unverified |
| App Kit + viem adapter | USDC bridge estimation/execution and swap requests | Installed and called in source; not evidence of every available route/token |
| CCTP | USDC burn/mint transport integration and chain configuration | Successful cross-chain transfer not verified here |
| Gas Station / Paymaster | No verified hosted integration or policy established | App-operated relaying/testnet funding must not be described as Circle-managed sponsorship |

New email sign-in creates/restores **Privy embedded EVM wallets**, not Circle wallets. The legacy Privy-to-Circle compatibility function is not the current primary onboarding flow. See [Circle integration evidence](docs/circle-alliance-technical-status.md#c-circle-products).

## 6. Supported networks and tokens

| Setting | Arc Mainnet | Arc Testnet |
| --- | --- | --- |
| Chain ID | `5042` | `5042002` |
| Public RPC | `https://rpc.mainnet.arc.io` | `https://rpc.testnet.arc.io` |
| Explorer | [explorer.arc.io](https://explorer.arc.io) | [explorer.testnet.arc.io](https://explorer.testnet.arc.io) |
| USDC ERC-20 | `0x3600000000000000000000000000000000000000` | Same address; independent balances/state |
| ERC-20 accounting | 6 decimals | 6 decimals |
| Native gas accounting | USDC, 18 decimals | USDC, 18 decimals |

Direct Circle bridge code declares Arc routes with Ethereum, Base, Avalanche, Arbitrum, Optimism, Polygon and corresponding testnets, within the **same** environment. LI.FI routes depend on its current capabilities and quotes; a chain selector is not a compatibility guarantee.

USDC is the implemented settlement token and direct Circle bridge token. The swap screen declares **EURC and cirBTC** alongside USDC, but issuer provenance, those configured token deployments, executable quotes and successful swaps were not established. Do not describe all displayed assets as verified Circle-supported routes. [Token configuration](src/lib/arc-swap-tokens.ts).

## 7. Smart contract architecture

- **[ExpenseManager](contracts/ExpenseManager.sol):** rooms, membership, expense shares and direct debtor-to-payer settlement. `settleWith` clears open shares owed to one counterparty; it does not net reciprocal obligations.
- **[NestTreasuryV3](contracts/NestTreasuryV3.sol):** pooled USDC with per-workspace available/reserved accounting, manager payment approvals, recurring execution, milestones and budgets. Owner emergency withdrawals and single-manager policy paths mean not every outflow requires multiple approvals. Recurring execution needs a caller.
- **[NestBridgeRegistry](contracts/NestBridgeRegistry.sol):** caller-submitted transfer index. It neither transports funds nor independently verifies source/destination delivery.
- **[NestBusinessV2](contracts/NestBusinessV2.sol):** experimental credit/delegated settlement model; separate from the primary ExpenseManager flow. No migration of old rooms is implied.

The application uses TanStack Start, React, TypeScript, Wagmi/Viem and RainbowKit. Arc state/events are the financial ledger; optional account caches are not token custody or authoritative remote-chain proof. Source and deployment artifact equivalence remains a separate verification step.

## 8. Security and transaction model

Core ExpenseManager and Treasury write paths implement selected-chain checks, deployment checks, simulation and receipt-status handling. Network-tagged invites and environment-scoped bridge caches prevent several cross-network mistakes. LI.FI/Circle helpers reject partial, refunded or approval-only results as successful transport completion.

These safeguards are **not an independent security audit** and do not certify all write paths or cached receipts. Known gaps include Business V2 write coverage, agent-history network separation, historic registry receipts and treasury governance acceptance.

App-operated EIP-3009 sponsorship supports bounded **USDC direct transfers**, not gasless ExpenseManager settlements or arbitrary contract calls. It defaults off and requires network-specific keys, recipient/value/gas policy and operational review. A separate Testnet onboarding funding path still uses the deployer key and optional anti-repeat storage; it is not a verified Circle Paymaster or strictly enforced lifetime grant. No keys or production settings were changed for this documentation review.

## 9. Development and deployment instructions

```sh
bun install --frozen-lockfile
bun run dev
```

Use Testnet for development. Configure only the services you need; never commit secrets.

Existing checks:

```sh
bun run lint
bun test src/lib/chain/*.test.js src/lib/lifi.test.js src/lib/bridge-history-scope.test.js src/lib/circle-bridge.test.js src/lib/gasless-policy.test.js src/lib/privy-wallet-policy.test.js src/lib/docs-domain.test.js
bun scripts/audit-arc-networks.mjs
forge test -vvv
```

In a normal developer/CI environment, run the frontend TypeScript check configured in [.github/workflows/ci.yml](.github/workflows/ci.yml) and `bun run build`. This review used platform-managed build signals; no separate manual TypeScript or production build was run. Foundry requires its toolchain and `forge-std`; local mock-token tests do not certify live deployments. Foundry pins Solidity **0.8.24**, while Node deployment tooling uses **0.8.28**.

Read [deployment instructions](docs/arc-mainnet-deployment.md) before any operator-approved deployment. Preserve the existing ExpenseManager; replacements do not migrate rooms. Mainnet workflow is manually confirmed; some Testnet workflows also support commit-marker-gated push triggers. No workflow or deployment was run for this review.

## 10. Environment variable configuration

These are **names and purposes only**; no secrets or hosted configuration are exposed.

| Public build-time variable | Purpose |
| --- | --- |
| `VITE_ARC_DEFAULT_NETWORK` | `testnet` by source default; explicit `mainnet` selects Mainnet |
| `VITE_NEST_EXPENSE_MANAGER_MAINNET_ADDRESS` / `VITE_NEST_EXPENSE_MANAGER_MAINNET_BLOCK` | Optional overrides of the existing Mainnet ledger and creation block |
| `VITE_NEST_TREASURY_V3_ADDRESS` / `VITE_NEST_TREASURY_V3_MAINNET_ADDRESS` | Testnet override / explicit verified Mainnet treasury address |
| `VITE_NEST_BRIDGE_REGISTRY_ADDRESS` / `VITE_NEST_BRIDGE_REGISTRY_MAINNET_ADDRESS` | Testnet override / explicit verified Mainnet registry address |
| `VITE_NEST_BUSINESS_V2_ADDRESS` / `VITE_NEST_BUSINESS_V2_MAINNET_ADDRESS` | Optional experimental deployments |
| `VITE_PRIVY_APP_ID` | Public Privy app identifier |
| `VITE_LIFI_INTEGRATOR` | LI.FI integrator attribution |

Server configuration uses `PRIVY_APP_ID`/`PRIVY_APP_SECRET`, legacy `CIRCLE_API_KEY`/`CIRCLE_APP_ID` and optional `CIRCLE_GOOGLE_CLIENT_ID`. Provider credentials must match the intended environment. Do not prefix private credentials with `VITE_`.

For each `GASLESS_TESTNET` or `GASLESS_MAINNET` prefix, the relay reads `_ENABLED`, `_PRIVATE_KEY`, `_RECIPIENTS`, `_MAX_VALUE_UNITS` and `_MAX_GAS_UNITS`; production sponsorship must remain off until operational controls and funded acceptance pass. `DEPLOYER_PRIVATE_KEY`, `ARC_NETWORK`, `ARC_RPC_URL` and `CONFIRM_MAINNET_DEPLOY` belong to operator tooling, not browser configuration. [Full configuration cautions](docs/arc-mainnet-deployment.md).

The existing read-only audit hardcodes canonical ExpenseManager and Testnet Treasury/Registry addresses; it does not automatically represent every frontend override. Resolve and validate actual public build settings separately.

## 11. Known limitations and roadmap

1. Resolve treasury governance findings before Mainnet custody; deploy/configure missing Treasury/Registry only with operator approval.
2. Verify funded expenses, deposits, settlements, bridge delivery and existing-wallet restoration independently on each network.
3. Complete Business V2 write safeguards, cached-receipt verification and agent-history network isolation.
4. Add durable sponsorship rate/budget/idempotency controls and isolate the onboarding sponsor from the deployer.
5. Run Solidity tests and artifact/explorer-source checks; resolve full-repository lint and obtain release-specific CI evidence.
6. Establish reliable adoption/payment metrics; room counts are not users or volume.

Current checks: **34 safety tests passed**; full lint failed with **2,222 errors and 23 warnings**. Contract tests were not executable in this environment. See the [review report](docs/circle-alliance-review-report.md) for scope and exact results. Licensing terms are not established by a standalone license file in this checkout; a prior README's MIT label alone is not sufficient evidence.

## 12. Links

- [Nest live application](https://nestarc.xyz)
- [Technical documentation](https://docs.nestarc.xyz/) — separately maintained project
- [User-provided GitHub repository](https://github.com/sigmaserene1/nest) — direct synchronization not verified here
- [Circle Alliance technical status](docs/circle-alliance-technical-status.md)
- [Historical Arc production audit](docs/arc-production-audit.md)
- [Deployment and acceptance checklist](docs/arc-mainnet-deployment.md)
- [Documentation review report](docs/circle-alliance-review-report.md)
- [Arc documentation](https://docs.arc.io)
