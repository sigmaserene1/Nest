import { afterEach, expect, test } from "bun:test";
import {
  DEFAULT_ARC_ENVIRONMENT,
  arcChainFor,
  getArcEnvironment,
  setArcEnvironment,
} from "./arc-network.ts";

afterEach(() => {
  delete globalThis.window;
});

function browserWithPreference(initial = null) {
  const preferences = new Map(initial ? [["nest.arc.environment", initial]] : []);
  globalThis.window = {
    localStorage: {
      getItem: (key) => preferences.get(key) ?? null,
      setItem: (key, value) => preferences.set(key, value),
    },
    dispatchEvent: () => true,
  };
}

test("new sessions default to Arc Mainnet with real-asset chain 5042", () => {
  expect(DEFAULT_ARC_ENVIRONMENT).toBe("mainnet");
  expect(getArcEnvironment()).toBe("mainnet");
  browserWithPreference();
  expect(arcChainFor(getArcEnvironment()).id).toBe(5042);
});

test("an explicit legacy network preference is not relabeled as Mainnet", () => {
  browserWithPreference("testnet");
  expect(getArcEnvironment()).toBe("testnet");
  expect(arcChainFor(getArcEnvironment()).id).toBe(5042002);
});

test("selecting Mainnet persists the network independently of old workspaces", () => {
  browserWithPreference("testnet");
  setArcEnvironment("mainnet");
  expect(getArcEnvironment()).toBe("mainnet");
});