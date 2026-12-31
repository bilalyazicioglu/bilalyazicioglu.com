import { Projects, projectsMetadata } from "../../projects/Projects";

export const dynamic = "force-dynamic";
export const metadata = projectsMetadata("tr");

export default function Page() {
  return <Projects lang="tr" />;
}
