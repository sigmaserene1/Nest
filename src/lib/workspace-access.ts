import type { ArcEnvironment } from "./arc-network";

export type WorkspaceGate = "app" | "contract-setup" | "room-setup" | "loading";

/**
 * Mainnet account access never depends on a wallet balance or workspace.
 * Legacy Testnet onboarding keeps its existing explicit first-workspace gate.
 */
export function workspaceGateFor(input: {
  environment: ArcEnvironment;
  contractAddress: string | null;
  roomId: number | null;
  isLoading: boolean;
  isDemo: boolean;
}): WorkspaceGate {
  if (input.environment === "mainnet") return "app";
  if (!input.contractAddress) return "contract-setup";
  if (input.isDemo) return "app";
  if (!input.roomId && !input.isLoading) return "room-setup";
  if (!input.roomId) return "loading";
  return "app";
}

/** Only an authenticated Nest page can be a workspace-setup return target. */
export function safeAppReturnPath(value: unknown): string | null {
  if (typeof value !== "string" || !value.startsWith("/app")) return null;
  try {
    const url = new URL(value, "https://nest.local");
    if (url.origin !== "https://nest.local" || !url.pathname.startsWith("/app")) return null;
    if (url.pathname === "/app/setup") return null;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return null;
  }
}

/** Standalone setup exits after success; the legacy Testnet gate only unmounts. */
export function workspaceSetupSuccessPath(pathname: string, returnTo: unknown): string | null {
  if (pathname !== "/app/setup") return null;
  return safeAppReturnPath(returnTo) ?? "/app";
}
