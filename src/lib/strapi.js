
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;



export async function fetchGlobal() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/global`,
    { cache: "no-store" }
  );

  const json = await res.json();
  return json.data;
}




export async function fetchHomePage() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/home-page`,
    { cache: "no-store" }, 
  );

  const json = await res.json();
  return json.data;
}


export async function fetchPageBySlug(slug) {
  const res = await fetch(
    `${STRAPI_URL}/api/pages?filters[slug][$eq]=${slug}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch page");
  }

  const json = await res.json();
  return json.data[0]; // we only expect one page
}
 

export async function getBlogBySlug(slug) {
  const res = await fetch(`${STRAPI_URL}/api/blogs?filters[slug][$eq]=${slug}`, {
    cache: "no-store",
  });

 if (!res.ok) {
    throw new Error("Failed to fetch page");
  }

    const json = await res.json();
  return json.data?.[0] || null;
}


export async function getBlogs() {
  const res = await fetch(
    `${STRAPI_URL}/api/blogs`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch blogs");
  }

  return res.json();
}

