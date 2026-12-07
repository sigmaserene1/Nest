import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Check, Minus, Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Pointer-driven 3D tilt. Transforms only — GPU composited, no React re-render per move. */
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  return (
    <div className="tilt-stage">
      <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`tilt-card ${className}`}>
        {children}
        <span aria-hidden className="tilt-glare" />
      </div>
    </div>
  );
}

const TOKENS = ["USDC", "EURC", "Arc Mainnet", "CCTP", "Ethereum", "Base", "Arbitrum", "Avalanche", "Optimism", "Polygon", "Gasless pay", "Onchain receipts"];

export function TokenMarquee() {
  const row = [...TOKENS, ...TOKENS];
  return (
    <div className="marquee-mask overflow-hidden border-y border-border bg-card/50 py-4" aria-label="Supported networks and assets">
      <div className="marquee-track flex w-max gap-10">
        {row.map((t, i) => (
          <span key={i} aria-hidden={i >= TOKENS.length} className="flex items-center gap-2.5 whitespace-nowrap font-display text-sm font-semibold text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" /> {t}
          </span>
        ))}
      </div>
    </div>
  );
}

const NAMES = ["You", "Maya", "Leo", "Aisha", "Sam", "Noah"];

/** Live, local-only split preview. No chain calls — purely illustrative math. */
export function SplitPlayground({ onLaunch }: { onLaunch: () => void }) {
  const [amount, setAmount] = useState(240);
  const [people, setPeople] = useState(3);
  const [settled, setSettled] = useState(false);
  const share = Math.floor((amount / people) * 100) / 100;
  const owed = Math.round((amount - share) * 100) / 100;

  return (
    <div className="landing-playground grid items-center gap-10 lg:grid-cols-2">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1.5 text-xs font-bold text-brand">
          <Sparkles className="h-3.5 w-3.5" /> Try it live
        </span>
        <h2 className="mt-6 text-3xl leading-[1.05] sm:text-5xl">
          Split a bill in{" "}
          <span className="font-quote font-normal italic text-brand">seconds.</span>
        </h2>
        <p className="mt-5 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
          From dinner plans to shared rent. One bill, fair shares, everyone square.
        </p>

        <div className="landing-split-controls mt-8 space-y-6 rounded-2xl border border-border bg-card p-6 shadow-sm">
          <label className="block">
            <span className="flex justify-between text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
              Bill amount <span className="font-mono text-foreground">{amount} USDC</span>
            </span>
            <input
              type="range" min={10} max={1000} step={5} value={amount}
              onChange={(e) => { setAmount(Number(e.target.value)); setSettled(false); }}
              className="nest-range mt-3 w-full"
            />
          </label>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">People</span>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" disabled={people === 2} aria-label="Remove person" onClick={() => { setPeople((p) => Math.max(2, p - 1)); setSettled(false); }} className="h-11 w-11 rounded-full"><Minus className="h-4 w-4" /></Button>
              <span className="w-6 text-center font-mono text-lg font-bold">{people}</span>
              <Button variant="outline" size="icon" disabled={people === 6} aria-label="Add person" onClick={() => { setPeople((p) => Math.min(6, p + 1)); setSettled(false); }} className="h-11 w-11 rounded-full"><Plus className="h-4 w-4" /></Button>
            </div>
          </div>
          <Button
            onClick={() => setSettled(true)}
            className="w-full rounded-full bg-foreground py-3 text-sm font-bold text-background transition active:scale-[0.98] hover:bg-foreground/90"
          >
            {settled ? "Settled ✓ — now do it for real" : "Simulate settle"}
          </Button>
          {settled && (
            <Button variant="link" onClick={onLaunch} className="w-full text-center text-xs font-bold text-brand hover:underline">
              Launch Nest and settle on Arc →
            </Button>
          )}
        </div>
      </div>

      <div className="lx-card lx-ledger" data-stage={settled ? "receipt" : "split"}>
        <div className="lx-topbar">
          <span className="lx-workspace"><span className="lx-mark"><Sparkles /></span>Dinner with friends</span>
          <span className="lx-live" data-settled={settled}><span />{settled ? "Example settled" : "Split preview"}</span>
        </div>
        <div className="lx-ledger-head">
          <div>
            <p className="lx-eyebrow">Total expense</p>
            <p className="lx-amount lx-amount-sm" key={amount}><span className="lx-amount-whole">{amount.toLocaleString("en-US")}</span><span className="lx-amount-cents">.00</span></p>
          </div>
          <div className="lx-ledger-meta">
            <span className="lx-avatars" aria-hidden>{NAMES.slice(0, people).map((n, i) => <span key={n} className="lx-avatar" data-tone={i % 6}>{n[0]}</span>)}</span>
            <small>{people} members · USDC</small>
          </div>
        </div>
        <table className="lx-table lx-ledger-table">
          <caption className="sr-only">Example net balances in USDC</caption>
          <thead><tr><th scope="col">Member</th><th scope="col">Net balance</th></tr></thead>
          <tbody>
            {NAMES.slice(0, people).map((n, i) => (
              <tr key={n} style={{ ["--d" as string]: `${i * 50}ms` }}>
                <th scope="row">
                  <span className="lx-member">
                    <span className="lx-avatar" data-tone={i % 6}>{n[0]}</span>
                    <span className="lx-member-text">{n}<small>{i === 0 ? "Paid the bill" : settled ? "Settled" : "Owes a share"}</small></span>
                  </span>
                </th>
                <td>
                  <span className="lx-net" data-positive={i === 0}>
                    {i === 0 ? `+${owed.toFixed(2)}` : `−${share.toFixed(2)}`}
                    {settled && i > 0 && <Check />}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="lx-ledger-foot">
          <span>Each share</span>
          <strong>{share.toFixed(2)} <small>USDC</small></strong>
        </div>
      </div>
    </div>
  );
}
