import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/trabalhe-conosco")({
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
});
