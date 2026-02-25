import { notFound } from "next/navigation";
import { getBlogBySlug } from "@/lib/strapi";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

export default async function BlogSingle({ params }) {
  const { slug } = await params;

  const blog = await getBlogBySlug(slug);

  if (!blog) notFound();

  const imageUrl = blog.image?.url ? `${STRAPI_URL}${blog.image.url}` : null;

  return (
    <main className="bg-gray-50 singleBlog">
      {/* Hero */}
      <section className="relative">
        {imageUrl && (
          <div className="relative h-[60vh] w-full overflow-hidden">
            <img
              src={imageUrl}
              alt={blog.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
        )}

        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
              {blog.title}
            </h1>

            {blog.excerpt && (
              <p className="mt-6 text-lg text-gray-200 max-w-2xl mx-auto">
                {blog.excerpt}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="relative z-10 -mt-20 pb-15">
        <div className="mx-auto max-w-3xl rounded-2xl bg-white px-6 py-12 shadow-xl md:px-10">
          <article className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-blue-600">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {blog.content}
            </ReactMarkdown>
          </article>
        </div>
      </section>
    </main>
  );
}
