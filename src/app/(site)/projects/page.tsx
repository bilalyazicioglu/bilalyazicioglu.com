import { Projects, projectsMetadata } from "./Projects";

export const dynamic = "force-dynamic";
export const metadata = projectsMetadata("en");

export default function Page() {
  return <Projects lang="en" />;
}
