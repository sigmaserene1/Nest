<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Page-entrance wrappers must not animate transforms or retain animation stacking contexts; nested fixed payment and expense overlays must stay viewport-anchored above navigation.
- Build scripts set NODE_OPTIONS max-old-space-size and Privy loads browser-only (lazy) — the wallet/auth SDKs otherwise exhaust memory in the server build.
- Native Privy email wallets are created/restored in the browser-only wallet bridge and exposed through an SSR-safe wagmi connector; legacy Circle access remains separate to preserve old wallet identities.
- Email wallet creation decisions use a tested identity policy; linked EVM wallets restore instead of being replaced, and wagmi connections are serialized to avoid duplicate connection races.
- Canonical ExpenseManager deployments have verified public defaults in chain config, with optional environment overrides; missing production variables must not hide an already-deployed contract.
- Mobile primary navigation has an explicit viewport-bottom safe-area offset and matching content clearance so tabs remain reachable on long pages.
- Keep page-specific search and sharing metadata on leaf routes; root metadata contains sitewide defaults only so pages never inherit conflicting titles or descriptions.
- Landing 3D imports Three.js only after mount, disposes GPU resources, and pauses offscreen/reduced-motion rendering; a bundled sculpture image preserves the page when WebGL is unavailable.
- Expressive landing lighting and hero color overrides are scoped under `.landing-page`/`.landing-hero`; shared app tokens remain untouched to isolate marketing presentation from financial screens.
- Live landing color washes use a browser-mounted canvas with capped pixel density and frame rate, pausing offscreen, in hidden tabs and for reduced motion to keep sign-in responsive.
- Landing headline pointer and touch effects stay in a dedicated browser-safe component; animate only lettering, not page wrappers, to preserve viewport overlays.
- Landing phone navigation uses an accessible expandable menu to preserve first-screen space; all section links remain available without changing app navigation.
- Documentation lives in a separate project; use external Docs links and keep /docs redirect-only with permanent server redirects and browser navigation fallback, never hostname router rewrites.
- Financial write boundaries verify the provider's chain and deployed code and simulate before broadcasting; selected-network changes invalidate the prepared action to prevent cross-network writes.
- Invitation payloads and bridge caches carry the network identity; legacy unversioned invites resolve only to Testnet because both ExpenseManager deployments share a numeric address.
- Relayer sponsorship uses separate per-network keys, explicit recipient/value/gas policies and defaults off; never reuse the deployment key for a public gas relay.
- Bridge success requires completed destination delivery evidence; refunded, partial, pending and approval-only results must not become completed receipts.
- Default new sessions to Mainnet and configure Privy for the selected Arc network; preserve explicit network preferences and legacy isolation so a presentation update never relabels Testnet funds as real assets.
