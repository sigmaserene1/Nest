import { expect, test } from "bun:test";
import { safeAppReturnPath, workspaceGateFor, workspaceSetupSuccessPath } from "./workspace-access.ts";

const noWorkspace = {
  contractAddress: "0x709cbad88162b999882788155cde79ade46a6d42",
  roomId: null,
  isLoading: false,
  isDemo: false,
};

test("a Mainnet account with no workspace opens the app instead of forced setup", () => {
  expect(workspaceGateFor({ ...noWorkspace, environment: "mainnet" })).toBe("app");
});

test("Mainnet access does not depend on a deployed contract or saved workspace", () => {
  expect(
    workspaceGateFor({
      ...noWorkspace,
      environment: "mainnet",
      contractAddress: null,
    }),
  ).toBe("app");
});

test("Testnet keeps its existing first-workspace setup", () => {
  expect(workspaceGateFor({ ...noWorkspace, environment: "testnet" })).toBe("room-setup");
});

test("workspace setup closes to the previous authenticated page", () => {
  expect(safeAppReturnPath("/app/expenses?filter=open")).toBe("/app/expenses?filter=open");
});

test("workspace setup never uses the landing page or an external page as its return target", () => {
  expect(safeAppReturnPath("/")).toBeNull();
  expect(safeAppReturnPath("https://example.com")).toBeNull();
  expect(safeAppReturnPath(undefined)).toBeNull();
});

test("standalone workspace creation returns to the previous app page after success", () => {
  expect(workspaceSetupSuccessPath("/app/setup", "/app/expenses?filter=open")).toBe(
    "/app/expenses?filter=open",
  );
  expect(workspaceSetupSuccessPath("/app/setup", undefined)).toBe("/app");
});

test("legacy gated workspace creation stays on the page that unmounts setup", () => {
  expect(workspaceSetupSuccessPath("/app/expenses", "/app/members")).toBeNull();
});
