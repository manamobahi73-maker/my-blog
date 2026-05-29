import { getPosts } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-6 py-10 sm:px-8 lg:px-12">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.32em] text-slate-500">
            Blog
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Latest posts from My Blog
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            A responsive blog built with the Next.js App Router. Click a
            post title to view the full details.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </main>
  );
}
