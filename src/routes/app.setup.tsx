import { createFileRoute } from "@tanstack/react-router";
import { RoomSetup } from "@/components/nest/setup";
import { safeAppReturnPath } from "@/lib/workspace-access";

export const Route = createFileRoute("/app/setup")({
  validateSearch: (search: Record<string, unknown>) => ({
    returnTo: safeAppReturnPath(search.returnTo),
  }),
  component: WorkspaceSetupPage,
  head: () => ({
    meta: [
      { title: "Create a workspace — Nest" },
      {
        name: "description",
        content: "Optionally create a shared Nest workspace on your selected Arc network.",
      },
      { property: "og:title", content: "Create a workspace — Nest" },
      {
        property: "og:description",
        content: "Create a shared workspace for expenses and USDC settlement when you are ready.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function WorkspaceSetupPage() {
  return <RoomSetup />;
}
