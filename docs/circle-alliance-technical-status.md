# Nest — Circle Alliance technical status

Reviewed **2026-11-23 UTC** against the current Lovable-connected checkout and fresh read-only Arc RPC responses. Nest is an independently developed shared-finance application; no company registration, regulatory approval, partnership, independent audit or production readiness is asserted.

## Evidence vocabulary and scope

- **Implemented:** callable contract/application code exists. A dependency alone is insufficient.
- **Deployed/read-verified:** RPC chain identity, nonempty bytecode and specified view functions were checked. This does not establish compiler equivalence, explorer source verification or every function's safety.
- **Transaction-verified:** a successful receipt plus relevant state/destination readback demonstrates the particular operation. No funded user payment or bridge flow was exercised in this review.
- **Not configured:** no Mainnet address in checked source defaults/audit input; this does not prove no deployment exists anywhere on that network.

Inspection covered README, repository docs, contracts/test sources, frontend routes, wallet/bridge/sponsor modules, network configuration, deployment scripts and workflows. Hosted secrets/settings were not inspected. The public Docs site is in another project and was not edited; direct synchronization with the user-provided GitHub repository is unverified.

## A. Network status

The site can be live while individual financial modules are unavailable or unverified. Earlier Testnet information remains valid for Testnet; it must not be presented as Mainnet deployment evidence.

### Independent deployment/read checks

RPCs: `https://rpc.testnet.arc.io` (5042002) and `https://rpc.mainnet.arc.io` (5042). Samples: **Testnet block 73,630,492; Mainnet block 32,666,641**. The script samples latest reads sequentially, not one atomic historical snapshot; sampled heads were equal within each environment in this run. Full machine-readable output: [network evidence](circle-alliance-network-evidence.jsonl).

| Component | Testnet | Mainnet | Verified evidence |
| --- | --- | --- | --- |
| Expense contract | `0x709cbad88162b999882788155cde79ade46a6d42` | Same numeric address, independent state | 12,653 runtime bytes on both; correct `usdc()`; `roomCount()` 20 / 1 |
| Treasury V3 | `0x1173776512ae96af2a480a8a1898df8582489425` | No configured default | Testnet 17,465 runtime bytes, correct `usdc()`, `workspaceCount()` 3; no Mainnet code at this Testnet address |
| Bridge Registry | `0x2dd392fc3f6b10e5520c309164216351f4f7c27b` | No configured default | Testnet 4,638 runtime bytes, `bridgeCount()` 0; no Mainnet code at this Testnet address |
| Business V2 | Optional environment address | Optional environment address | No independently verified deployment in this review |
| USDC ERC-20 | `0x3600000000000000000000000000000000000000` | Same numeric address | Deployed bytecode and `decimals()` = 6 on both |

Fresh Mainnet ExpenseManager deployment-receipt check: transaction **`0xd367e5453d125232831614154cf2c3621886a2ff71ca3a0ddc7914d0ba1c36e7`**, status `0x1`, contract address matching the table, block **21,213,840**. [Existing receipt on Mainnet explorer](https://explorer.arc.io/tx/0xd367e5453d125232831614154cf2c3621886a2ff71ca3a0ddc7914d0ba1c36e7). This is a contract creation, **not proof of payment delivery**. No new deployment was performed.

Runtime hashes:

| Deployment | Keccak-256 of runtime code |
| --- | --- |
| Mainnet ExpenseManager | `0x0f912f3e4a188a94f7ece3b0b2e3762eb182ab72f189f73e021f6ed8b2edd8e1` |
| Testnet ExpenseManager | `0x662e127362037fb1c3c1332b802bd690a6250fa4e3d61635461587365e178100` |
| Testnet Treasury V3 | `0x7cb993119c378fe2d754b96b11c1624e2594ad30c2178693d65b126298a904cc` |
| Testnet Registry | `0x7dfcba7da99127b173334384c6bff830ca391ce487f5d9413624bcf6270a84bd` |

### Transaction availability versus transaction verification

- **Mainnet:** ExpenseManager address and app write path exist; selected-chain, code, simulation and receipt guards run when an action is attempted. No authorized funded expense/payment/settlement was completed here. Treasury and registry cannot be called Mainnet-live from checked defaults; Business V2 availability is unestablished.
- **Testnet:** ExpenseManager, Treasury and Registry are deployed and respond to sampled reads. Their code supports transactions, but this documentation review performed no wallet-signed functional transfer or funded acceptance sequence. Existing room/workspace counters show state exists, not correctness of every financial operation.
- **Bridging:** optional Nest registry deployment is separate from transport. LI.FI/App Kit availability depends on provider, chain pair and wallet. No successful delivery was established on either environment.
- **Configuration caveat:** `scripts/audit-arc-networks.mjs` hardcodes canonical ExpenseManager and Testnet Treasury/Registry targets and reads Mainnet Treasury/Registry variables. It does not resolve all frontend overrides. Actual hosted public build values require a separate sanitized settings check. Code absence at the known Testnet addresses does not establish global absence of any Mainnet treasury/registry.

Source: [network definitions](../src/lib/arc-network.ts), [ExpenseManager selection](../src/lib/chain/config.ts), [treasury selection](../src/routes/app.treasury.tsx), [registry selection](../src/lib/bridge-registry.ts), [read-only audit](../scripts/audit-arc-networks.mjs).

## B. Feature verification

Testnet/Mainnet columns distinguish deployment/read verification from functional verification. **No row is certified as an end-to-end funded product flow.**

| Feature | Implemented | Testnet | Mainnet | Evidence | Remaining blockers |
| --- | --- | --- | --- | --- | --- |
| Treasury vaults | Yes: per-workspace accounting in one pooled contract, not separately deployed vaults | V3 deployed/read-verified; funded flow unverified | V3 not configured | `NestTreasuryV3.sol` workspace balances and `deposit`; `app.treasury.tsx` | Governance acceptance, Mainnet deployment, custody tests |
| Role-based signers | Owner/manager/member roles; onchain manager approval transactions | V3 deployed/read-verified; permissions unverified end to end | V3 not configured | `setManager`, `setApprovalThreshold`, `approvePayment` | Owner escape hatch, historical approvals/threshold changes; not universal multisig |
| Group funding | USDC treasury deposit implementation | V3 deployed/read-verified; contribution flow unverified | V3 not configured | `deposit` transfers tokens into contract | Funded tests; no individual investment shares or automatic redemption promise |
| Batch payouts | Experimental Business V2 batch debt settlement; **no established general treasury batch payroll** | Business deployment/flow not verified | Business deployment/flow not verified | `NestBusinessV2.settleBatch` (up to 32 creditors) | Dedicated deployment/UI verification and business write safeguards |
| Gasless settlements | **Not implemented for ExpenseManager settlement**; conditional direct-USDC authorization relay exists | Relay policy/execution unverified; Testnet onboarding funding is separate | Relay defaults off; operation unverified | `gasless.functions.ts`, `gasless-policy.ts`, `onboarding-gas.functions.ts` | No Circle sponsorship proof; operational rate/budget controls; isolate onboarding key |
| Cross-chain bridging | Circle App Kit USDC path and LI.FI path | Code present; no delivered transfer verified | Code present; no delivered transfer verified | `circle-bridge.ts`, `lifi.ts`, `app.bridge.tsx` | Live route/quote support, both legs and destination readback; cached history not proof |
| Shared expenses | Room/member/share recording | ExpenseManager deployed/read-verified; UI write flow unverified | ExpenseManager deployed/read-verified; UI write flow unverified | `ExpenseManager.addExpense`, `app.expenses.tsx` | Authorized wallet tests; expense record is not proof of purchase |
| Member contributions | Treasury deposits; legacy direct payments do not create treasury shares | V3 read-verified; deposits unverified | V3 not configured | `NestTreasuryV3.deposit`; `ExpenseManager.directTransfer` | No contributor redemption accounting; funded tests |
| Treasury management | Proposals, recurring payments, escrow, budgets | V3 deployed/read-verified; funded/governance flows unverified | V3 not configured | `NestTreasuryV3.sol`, `app.treasury.tsx` | Governance decisions, caller/keeper for recurring execution, deployment |
| Payment settlements | Debtor-to-payer USDC share settlement in ExpenseManager | Deployed/read-verified; funded functional flow unverified | Deployed/read-verified; funded functional flow unverified | `settleSplit`, `settleWith`, `src/lib/chain/writes.ts` | Exact receipt/state UI readback; no automatic reciprocal netting |

Contract tests in `test/contracts` deploy fresh contracts and use **MockUSDC**, not live Arc funds. Test source and configured CI are not successful test-run evidence. The 34 passing JavaScript safety tests use selected rule cases/stubs; they do not certify the matrix's funded flows.

## C. Circle products

### USDC — actual settlement asset

ExpenseManager transfers approved USDC from debtor to payer; Treasury V3 collects/sends USDC through its pooled contract. Arc's ERC-20 USDC interface is **6 decimals**; native gas balance/accounting is **18 decimals**. Both interfaces must be handled distinctly. Bytecode/decimals and selected immutable token addresses were checked; actual user payment delivery was not.

Evidence: `contracts/ExpenseManager.sol` (`settleSplit`, `directTransfer`); `contracts/NestTreasuryV3.sol` (`deposit`, `executePayment`); `src/lib/chain/writes.ts`; `src/lib/arc-network.ts`.

### Circle User-Controlled Wallets — legacy support, not current onboarding

`src/lib/circle-wallet.functions.ts` calls Circle email/social credential, contract-execution and signing APIs. `src/lib/circle-sdk.ts`, `circle-session.ts`, `embedded-wallet.ts` and `use-email-auth.ts` implement legacy challenges/session restoration. Existing identities remain separate.

Current new-email wallets are created/restored with **Privy** in `src/components/nest/privy-wallet-bridge.tsx`. `circleSessionFromPrivy` is a separate compatibility mapping function; its existence does not make every Privy user a Circle wallet. Real OTP, expiry/reconnect, historical-wallet restoration and production provider settings were not verified. No claim is made that email-wallet creation needs a new profile/name.

### Circle App Kit — invoked integration, not just a dependency

`src/lib/circle-bridge.ts` constructs App Kit plus the viem adapter and calls `estimateBridge`/`bridge` with **USDC**. Direct routes require Arc as an endpoint, different chains, and one environment; counterpart declarations include Ethereum, Base, Avalanche, Arbitrum, Optimism and Polygon and listed testnets. Result validation requires successful SDK state, burn and mint hashes and no failed steps.

`src/routes/app.swap.tsx` also requests App Kit swaps. Declared EURC/cirBTC symbols/addresses in `arc-swap-tokens.ts` are not issuer/deployment/quote verification. Installed packages, symbol configuration and selector options do not prove current route liquidity or SDK support.

### CCTP — transport code/configuration, delivery unverified

`src/lib/cctp.ts` contains domain/token/messenger/transmitter configuration; `circle-bridge.ts` supplies the App Kit USDC bridge path and `lifi.ts` a separate routing provider path. Source burn or approval alone is insufficient delivery evidence. No successful source-burn/attestation/destination-mint sequence was exercised here, and SDK-reported hashes were not independently followed through a funded transfer. NestBridgeRegistry is **not** Circle CCTP and does not independently verify it.

### Gas Station / Paymaster — no verified Circle-managed sponsorship

No verified Circle Gas Station/Paymaster policy or sponsored production receipt was established. Two distinct app-operated mechanisms exist:

1. **Authorization relay:** `gasless.functions.ts` submits USDC `transferWithAuthorization`; defaults off; isolated per-network relay keys and allowlisted recipient/value/gas policy. It cannot clear ExpenseManager shares or sponsor arbitrary treasury calls. Durable rate limits, shared daily budget and idempotency are outstanding.
2. **Testnet onboarding funding:** `onboarding-gas.functions.ts` verifies Privy wallet ownership and estimates room-creation gas. It still reads the deployer key and its anti-repeat ledger is optional/fail-open for several storage errors. This is token funding, not a verified Circle paymaster or strictly guaranteed lifetime grant. Documented for a separate safe repair; no behavior/key was changed here.

Hosted Circle credentials, SMTP/social provider settings, production network availability and sponsor policy were not established by repository inspection.

## D. User adoption

Reliable active-user, unique-human, settled payment-volume, revenue, retention, partnership and bridge-volume metrics were **not established**. No such statistics are invented.

Available sampled **contract counters**: Testnet ExpenseManager rooms **20**, Testnet V3 workspaces **3**, Testnet registry records **0**, Mainnet ExpenseManager rooms **1**. They are not unique users, financial transaction counts, successful bridge counts or adoption evidence. One wallet may create multiple rooms; a room can exist without a settlement. The checked Mainnet creation receipt proves one deployment, not payment volume.

Prior website-visit snapshots are historical traffic, not verified financial adoption, and are not presented as current metrics. A defensible metrics report needs a defined period, verified contract event extraction with failed/duplicate transactions excluded, and a separate privacy-conscious wallet-to-user methodology. Private account records were not accessed.

## Inconsistencies corrected and safe-repair proposals

- Replaced broad “live on Mainnet” implications with module-by-module deployment/read/funded-verification distinctions; retained valid Testnet deployment information.
- Distinguished pooled treasury balances, wallet-to-wallet expense settlement, Business V2 batch debt settlement and the non-verifying bridge registry.
- Distinguished Privy onboarding, legacy Circle compatibility, actual App Kit calls, CCTP configuration and unverified Circle-managed sponsorship.
- Clarified the old audit's “before implementation” findings are historical, not all current defects.
- Corrected deployment handoff statuses (`NOT_CONFIGURED` versus missing code) and limited Mainnet-confirmation claims to guarded Node scripts.
- Corrected selected source comments only; left contract source/artifact metadata unchanged. Registry NatSpec's “completed” description remains overbroad and is documented here, not rewritten in an artifact-sensitive contract.
- No pending universal workspace migration is established: ExpenseManager and Treasury are distinct models; deploying replacements does not migrate old rooms.

**Separate proposals; not implemented:** (1) add Business V2 chain/code/simulation/receipt parity, (2) scope agent history by environment, (3) verify cached and registry-derived receipts against remote delivery, (4) define treasury owner/manager/approval semantics before custody, (5) isolate onboarding sponsorship and fail closed with durable rate/budget/idempotency controls, (6) make read-only audit targets resolve sanitized public frontend overrides. Each needs dedicated regression tests and explicit approval for any financial behavior/infrastructure change.

## Checks and required manual evidence

See [review report](circle-alliance-review-report.md). Before describing a capability as production-ready, provide release-specific build/typecheck/contract results, verified deployed-source provenance, hosted provider-policy evidence, and authorized funded receipts plus UI state readback on each network. Deploy missing modules only after governance acceptance and operator approval. This review changed documentation/comments only and moved no funds.
