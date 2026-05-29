import Link from "next/link";
import { getPost } from "@/lib/posts";

export async function generateMetadata({ params }: { params: { id: string } }) {
  const post = await getPost(params.id).catch(() => null);

  if (!post) {
    return {
      title: "Post not found",
      description: "The requested blog post could not be loaded.",
    };
  }

  return {
    title: post.title,
    description: post.body.slice(0, 140),
  };
}

export default async function PostPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    return (
      <main className="min-h-screen bg-slate-50 text-slate-950">
        <section className="mx-auto flex min-h-screen max-w-4xl flex-col gap-8 px-6 py-10 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
          >
            ← Back home
          </Link>
          <article className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
              Post unavailable
            </h1>
            <p className="mt-6 text-base leading-7 text-slate-700">
              This post could not be loaded. Please return home and try again.
            </p>
          </article>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="mx-auto flex min-h-screen max-w-4xl flex-col gap-8 px-6 py-10 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
        >
          ← Back home
        </Link>
        <article className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
            {post.title}
          </h1>
          <div className="mt-6 space-y-4 text-base leading-7 text-slate-700">
            <p>{post.body}</p>
          </div>
        </article>
      </section>
    </main>
  );
}
