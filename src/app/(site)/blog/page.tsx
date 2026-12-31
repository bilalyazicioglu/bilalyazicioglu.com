import { PageHeader } from "@/components/PageHeader";
import { BlogList } from "@/components/BlogList";
import { getAllPosts } from "@/lib/blog";
import { getViewCount } from "@/lib/views";
import { pageMetadata } from "@/lib/site-pages";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata(
  "/blog",
  "Blog",
  "Notes in English and Turkish on Linux, Rust, self-hosting and things I build and read."
);

export default function BlogPage() {
  // View counts are read here rather than in the list, so the client component
  // never has to fetch them a row at a time.
  const posts = getAllPosts().map((post) => ({
    ...post,
    views: getViewCount(post.slug),
  }));

  return (
    <div className="font-ui text-[15px] leading-[1.75]">
      <PageHeader name="blog" section={1} kind="User Commands" summary="notes on engineering and the things I build">
        <p>I write in English and Turkish about systems software, running this site and whatever else I’m reading or building.</p>
      </PageHeader>
      <BlogList posts={posts} />
    </div>
  );
}
