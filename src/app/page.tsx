import { HomePage } from "@/components/home-page";

// Fail the build if request-specific code accidentally makes this route dynamic.
export const dynamic = "error";

export default function Page() {
  return <HomePage />;
}
