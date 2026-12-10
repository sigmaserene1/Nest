import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Fuel, LifeBuoy, SearchCheck } from "lucide-react";
import { PublicShell } from "@/components/nest/public-shell";

const EXPLORER_URL = "https://explorer.arc.io/";

export const Route = createFileRoute("/support")({
  component: SupportPage,
  head: () => ({
    meta: [
      { title: "Nest Support — Arc wallets and USDC payments" },
      {
        name: "description",
        content: "Get help with Nest's Arc Mainnet wallets and real USDC payments: contact support, review funding options, verify transactions in the explorer and report reproducible issues.",
      },
      { property: "og:title", content: "Nest Support — Arc wallets and USDC payments" },
      { property: "og:description", content: "Contact Nest support, review Arc Mainnet funding, check onchain transactions and find documentation for shared expenses and USDC settlement." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://nestarc.xyz/support" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://nestarc.xyz/support" }],
  }),
});

function SupportPage() {
  return (
    <PublicShell
      eyebrow="Support"
      title="Get help with Nest"
      description="Help for Arc Mainnet users: real USDC funding, explorer verification, documentation and issue reporting."
    >
      <main className="mx-auto max-w-5xl px-5 py-10 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          <Card
            icon={LifeBuoy}
            title="Contact"
            body="For product, partnership or review questions, email the Nest project support address."
          >
            <a
              href="mailto:auth@nestarc.xyz"
              className="inline-flex items-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-xs font-bold text-background"
            >
              auth@nestarc.xyz
            </a>
          </Card>

          <Card
            icon={Fuel}
            title="Need USDC on Arc Mainnet?"
            body="Receive USDC on Arc Mainnet or use a supported bridge route. Check the destination network, recipient and fees carefully: Mainnet transfers use real assets."
          >
            <External href="https://docs.nestarc.xyz/">Read funding guidance</External>
          </Card>

          <Card
            icon={SearchCheck}
            title="Verify onchain"
            body="Use the Arc Mainnet explorer to inspect contract addresses, wallet activity and transaction hashes independently."
          >
            <External href={EXPLORER_URL}>Open Arc explorer</External>
          </Card>
        </div>

        <section className="mt-8 rounded-3xl border border-border bg-card p-6">
          <h2 className="text-lg font-bold">Before reporting a Mainnet problem</h2>
          <ol className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
            <li><strong className="text-foreground">1.</strong> Confirm the wallet is on Arc Mainnet (chain ID 5042).</li>
            <li><strong className="text-foreground">2.</strong> Confirm the wallet has enough USDC for the payment and network fees.</li>
            <li><strong className="text-foreground">3.</strong> Copy the transaction hash or failed route details if one exists.</li>
            <li><strong className="text-foreground">4.</strong> Check the same address/transaction in the Arc explorer.</li>
            <li><strong className="text-foreground">5.</strong> Do not send a seed phrase, private key, password or recovery code.</li>
          </ol>
        </section>

        <div className="mt-6 flex flex-wrap gap-2">
          <a href="https://docs.nestarc.xyz/" className="rounded-xl border border-border px-4 py-2.5 text-xs font-bold hover:bg-muted">
            Read Nest docs
          </a>
        </div>
      </main>
    </PublicShell>
  );
}

function Card({
  icon: Icon,
  title,
  body,
  children,
}: {
  icon: typeof LifeBuoy;
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-border bg-card p-6">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand/10 text-brand">
        <Icon className="h-5 w-5" />
      </span>
      <h2 className="mt-5 text-base font-bold">{title}</h2>
      <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">{body}</p>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-xs font-bold transition hover:border-brand/35 hover:bg-muted"
    >
      {children} <ExternalLink className="h-3.5 w-3.5" />
    </a>
  );
}
