import Link from "next/link";
import { getBlogs } from "@/lib/strapi";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

export default async function BlogArchive() {
  const data = await getBlogs();
  const blogs = data.data;

  return (
    <main className="relative mx-auto max-w-7xl px-4 py-16">
      {/* Header */}
      <div className="mb-14 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900">
          Insights & Articles
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
          Deep dives, tutorials, and thoughts on building modern web
          experiences.
        </p>
      </div>

      {/* Grid */}
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => {
          const imageUrl = blog.image?.url
            ? `${STRAPI_URL}${blog.image.url}`
            : null;

          return (
            <article
              key={blog.id}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              {/* Image */}
              {imageUrl && (
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={imageUrl}
                    alt={blog.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              )}

              {/* Content */}
              <div className="flex h-full flex-col p-6">
                <h3 className="mb-3 text-[20px] min-h-[55px] font-bold leading-snug text-gray-900 group-hover:text-blue-600 transition-colors">
                  {blog.title}
                </h3>

                <p className="mb-6 line-clamp-3 text-sm text-gray-600">
                  {blog.excerpt}
                </p>

                <div className="">
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                  >
                    Read article
                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
