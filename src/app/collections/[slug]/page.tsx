import client from "@/contentful";
import Index from "@/src/components/StaticPages/Index";
import { WomensShopAllSkeleton } from "@/src/types/contentful";
import { notFound } from "next/navigation";
import type { EntriesQueries } from "contentful";

type PageProps = {
  params: Promise<{ slug: string }>;
};
export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const womenAllProducts = await client.getEntries({
    content_type: "womensShopAll",
  });

  return womenAllProducts.items.map((item) => ({
    slug: String(item.fields.slug),
  }));
}

export default async function Page({ params }: PageProps) {
  const resolvedParams = await params;
  const res = await client.getEntries<WomensShopAllSkeleton>({
    content_type: "womensShopAll",
    "fields.slug": resolvedParams.slug,
  } as EntriesQueries<WomensShopAllSkeleton, undefined>);

  const pageData = res.items[0];

  if (!pageData) {
    if (resolvedParams.slug !== "women-all-products") {
      return notFound(); // will show 404
    }
    return <div>No products found for this category.</div>;
  }

  // console.log("pageData", pageData);

  return (
    <div>
      <Index pageData={pageData} />
    </div>
  );
}
