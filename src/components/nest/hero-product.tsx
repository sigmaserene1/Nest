import { useState } from "react";
import { ArrowRight, Check, House, Plane, RotateCcw, ShieldCheck, Sparkles, Users, Utensils, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import usdcLogo from "@/assets/tokens/usdc.png.asset.json";

const EXAMPLES = [
  { label: "Dinner", total: 120, icon: Utensils },
  { label: "Rent", total: 1800, icon: House },
  { label: "Trip", total: 480, icon: Plane },
];
const MEMBERS = ["You", "Maya", "Leo"];
const STEPS = ["One bill", "Fair shares", "All square"] as const;
type Stage = "bill" | "split" | "receipt";

const money = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Interactive illustration only — never writes wallet or contract state. */
export function HeroProduct() {
  const [example, setExample] = useState(0);
  const [stage, setStage] = useState<Stage>("bill");
  const selected = EXAMPLES[example] ?? EXAMPLES[0];
  if (!selected) return null;
  const share = selected.total / MEMBERS.length;
  const stepIndex = stage === "bill" ? 0 : stage === "split" ? 1 : 2;
  const settledPct = stage === "receipt" ? 100 : 33;
  const [whole, cents] = money(selected.total).split(".");

  return (
    <div className="hero-product-stage hero-experience" aria-label="Interactive settlement example">
      <div className="lx-card" data-stage={stage}>
        <div className="lx-topbar">
          <span className="lx-workspace"><span className="lx-mark"><House /></span>Our shared space</span>
          <div className="lx-segment" role="group" aria-label="Example expenses" style={{ ["--i" as string]: example }}>
            <span className="lx-segment-thumb" aria-hidden />
            {EXAMPLES.map((item, index) => (
              <button key={item.label} type="button" aria-pressed={example === index} onClick={() => { setExample(index); setStage("bill"); }}>
                <item.icon />{item.label}
              </button>
            ))}
          </div>
          <span className="lx-live"><span />Example</span>
        </div>

        <div className="lx-grid">
          <aside className="lx-summary">
            <p className="lx-eyebrow">{stage === "receipt" ? "Balance cleared" : "Shared expense"}</p>
            <p className="lx-amount" key={`${example}-${stage}`}>
              <span className="lx-amount-whole">{whole}</span><span className="lx-amount-cents">.{cents}</span>
            </p>
            <p className="lx-asset"><img src={usdcLogo.url} alt="" width={20} height={20} />USDC on Arc</p>

            <div className="lx-ring-row">
              <div className="lx-ring" style={{ ["--p" as string]: settledPct }} aria-label={`${settledPct}% settled`}>
                <span>{stage === "receipt" ? "3/3" : "1/3"}<small>settled</small></span>
              </div>
              <ul className="lx-facts">
                <li><Users />3 members</li>
                <li><Sparkles />Equal split</li>
                <li><Zap />Instant settle</li>
              </ul>
            </div>
          </aside>

          <section className="lx-panel" aria-live="polite">
            {stage === "receipt" ? (
              <div className="lx-receipt" key="receipt">
                <span className="lx-receipt-badge"><Check /></span>
                <p className="lx-receipt-title">Everyone’s square</p>
                <p className="lx-receipt-sub">{selected.label} · 3 people · {money(selected.total)} USDC</p>
                <dl className="lx-receipt-lines">
                  {MEMBERS.slice(1).map((name) => (
                    <div key={name}><dt>{name} → You</dt><dd>{money(share)}</dd></div>
                  ))}
                </dl>
                <p className="lx-receipt-note"><ShieldCheck />Example receipt · No funds moved</p>
              </div>
            ) : (
              <table className="lx-table" key={`${example}-${stage}`}>
                <caption className="sr-only">{selected.label} example member allocations in USDC</caption>
                <thead><tr><th scope="col">Member</th><th scope="col">{stage === "bill" ? "Paid" : "Share"}</th><th scope="col">Status</th></tr></thead>
                <tbody>
                  {MEMBERS.map((name, index) => {
                    const value = stage === "bill" ? (index === 0 ? selected.total : 0) : share;
                    const ready = stage === "split" || index === 0;
                    const pct = Math.round((value / selected.total) * 100);
                    return (
                      <tr key={name} style={{ ["--d" as string]: `${index * 70}ms` }}>
                        <th scope="row">
                          <span className="lx-member">
                            <span className="lx-avatar" data-tone={index}>{name[0]}</span>
                            <span className="lx-member-text">{name}<small>{index === 0 ? "Paid the bill" : "Member"}</small></span>
                          </span>
                        </th>
                        <td>
                          <span className="lx-value">{money(value)}</span>
                          <span className="lx-bar" aria-hidden><span style={{ width: `${pct}%` }} /></span>
                        </td>
                        <td><span className="lx-pill" data-ready={ready}>{ready ? <Check /> : <span className="lx-pill-dot" />}{stage === "split" ? "Allocated" : index === 0 ? "Paid" : "Pending"}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </section>
        </div>

        <div className="lx-footer">
          <ol className="lx-steps" aria-label={`Step ${stepIndex + 1} of 3`} style={{ ["--s" as string]: stepIndex }}>
            {STEPS.map((label, i) => (
              <li key={label} data-active={i === stepIndex} data-done={i < stepIndex}><span>{i < stepIndex ? <Check /> : i + 1}</span>{label}</li>
            ))}
          </ol>
          <Button className="lx-cta" onClick={() => setStage(stage === "bill" ? "split" : stage === "split" ? "receipt" : "bill")}>
            {stage === "bill" ? "Split this bill" : stage === "split" ? "Preview settlement" : "Try again"}
            {stage === "receipt" ? <RotateCcw /> : <ArrowRight />}
          </Button>
        </div>
      </div>
    </div>
  );
}
