import { expect, test } from "bun:test";
import { settlementFundingAction } from "./settlement-access.ts";

test("a connected Mainnet or Testnet shortfall opens Bridge for the exact amount", () => {
  expect(settlementFundingAction({ isConnected: true, shortfall: 2.345678 })).toEqual({
    from: "base",
    to: "arc",
    amount: "2.345678",
    returnTo: "/app/settle",
  });
});

test("settlement funding is not required when the wallet has enough USDC", () => {
  expect(settlementFundingAction({ isConnected: true, shortfall: 0 })).toBeNull();
});

test("settlement funding does not replace wallet connection", () => {
  expect(settlementFundingAction({ isConnected: false, shortfall: 4 })).toBeNull();
});
