import { Home, homeMetadata } from "../Home";

export const dynamic = "force-dynamic";
export const metadata = homeMetadata("tr");

export default function Page() {
  return <Home lang="tr" />;
}
