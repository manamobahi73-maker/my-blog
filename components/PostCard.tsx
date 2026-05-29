import Link from "next/link";
import { Post } from "@/lib/posts";

export function PostCard({ post }: { post: Post }) {
  const preview =
    post.body.length > 110 ? `${post.body.slice(0, 110)}...` : post.body;

  return (
    <article className="overflow-hidden rounded-4xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <h2 className="text-xl font-semibold text-slate-950">
        <Link
          href={`/posts/${post.id}`}
          className="inline-block hover:text-slate-700"
        >
          {post.title}
        </Link>
      </h2>
      <p className="mt-4 text-sm leading-6 text-slate-600">{preview}</p>
    </article>
  );
}
