import { About, aboutMetadata } from "./About";

export const metadata = aboutMetadata("en");

export default function Page() {
  return <About lang="en" />;
}
