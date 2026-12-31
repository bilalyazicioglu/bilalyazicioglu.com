import { Projects, projectsMetadata } from "../../projects/Projects";

export const dynamic = "force-static";
export const metadata = projectsMetadata("tr");

export default function Page() {
  return <Projects lang="tr" />;
}
