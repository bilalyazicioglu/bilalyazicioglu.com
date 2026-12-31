import { OpenSource, openSourceMetadata } from "./OpenSource";

export const metadata = openSourceMetadata("en");

export default function Page() {
  return <OpenSource lang="en" />;
}
