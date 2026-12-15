export type SettlementFundingAction = {
  from: "base";
  to: "arc";
  amount: string;
  returnTo: "/app/settle";
};

/** A connected wallet with a real shortfall gets an exact-amount Bridge action on every Arc network. */
export function settlementFundingAction(input: {
  isConnected: boolean;
  shortfall: number;
}): SettlementFundingAction | null {
  if (!input.isConnected || !Number.isFinite(input.shortfall) || input.shortfall <= 0) return null;
  return {
    from: "base",
    to: "arc",
    amount: input.shortfall.toFixed(6),
    returnTo: "/app/settle",
  };
}
