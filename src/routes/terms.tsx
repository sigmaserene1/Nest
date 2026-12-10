import { createFileRoute } from "@tanstack/react-router";
import { PublicShell } from "@/components/nest/public-shell";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Terms of Use — Nest onchain group finance" },
      {
        name: "description",
        content: "Review Nest's terms for shared expenses and USDC settlement on Arc Mainnet, including real-asset payments, wallet responsibilities, network risks and third-party services.",
      },
      { property: "og:title", content: "Terms of Use — Nest onchain group finance" },
      { property: "og:description", content: "Conditions for using Nest's Arc Mainnet shared-expense and USDC settlement tools, including real-asset payments, wallet responsibilities and onchain risks." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://nestarc.xyz/terms" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://nestarc.xyz/terms" }],
  }),
});

function TermsPage() {
  return (
    <PublicShell
      eyebrow="Trust"
      title="Terms of use"
      description="Important conditions for using Nest on Arc Mainnet and making real-asset onchain payments."
    >
      <article className="mx-auto max-w-3xl px-5 py-10 lg:px-8">
        <p className="text-xs font-semibold text-muted-foreground">Last updated: December 10, 2026</p>

        <div className="mt-8 space-y-9 text-sm leading-7 text-muted-foreground">
          <Section title="1. Mainnet software and real assets">
            Nest supports Arc Mainnet. Mainnet USDC has real-world value, transactions may incur fees,
            and confirmed onchain payments generally cannot be reversed by Nest. Review the selected
            network, recipient, amount and approvals before signing. Features may change or become
            unavailable as the network and application evolve.
          </Section>

          <Section title="2. No custody or financial advice">
            Nest is software for recording shared obligations and initiating wallet-to-wallet onchain
            actions. It is not a bank, broker, investment adviser or financial adviser. Ordinary Nest
            settlement does not require Nest to take custody of a pooled user balance.
          </Section>

          <Section title="3. Your wallet and approvals">
            You are responsible for reviewing wallet addresses, networks, amounts and transaction
            approvals before signing. Never share a seed phrase or private key with Nest or anyone
            claiming to provide Nest support.
          </Section>

          <Section title="4. Smart-contract and network risk">
            Smart contracts, public RPC services, bridges, wallets and blockchain networks can contain
            bugs, experience downtime or behave unexpectedly. Test before relying on any workflow and
            do not treat contract source verification as a security audit or a guarantee of safety.
            Treasury deposits and bridge transfers carry additional contract and provider risks.
          </Section>

          <Section title="5. Third-party services">
            Nest may use or link to Circle, Arc infrastructure, LI.FI, wallet software, RPC providers,
            explorers and other third-party services. Their availability, security and terms are
            outside Nest's direct control.
          </Section>

          <Section title="6. Prohibited use">
            Do not use Nest to violate applicable law, interfere with the service, compromise another
            user's wallet or account, distribute malware, impersonate Nest/Arc/Circle, or attempt to
            obtain credentials or private keys from other users.
          </Section>

          <Section title="7. Availability and changes">
            Nest may modify, suspend or remove features as the product changes. Documentation
            reflects the current public build and may be updated when integrations or deployments change.
          </Section>

          <Section title="8. Contact">
            Questions about these terms can be sent to{" "}
            <a className="font-semibold text-brand hover:underline" href="mailto:auth@nestarc.xyz">
              auth@nestarc.xyz
            </a>
            .
          </Section>
        </div>
      </article>
    </PublicShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-base font-bold text-foreground">{title}</h2>
      <p className="mt-2">{children}</p>
    </section>
  );
}
