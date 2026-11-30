import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/equipamentos")({
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
});
