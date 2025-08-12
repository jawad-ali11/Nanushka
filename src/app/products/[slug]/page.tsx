import client from "@/contentful";
import ImageSection from "@/src/components/ImageSection";
import { ProductCardSkeleton } from "@/src/types/contentful";
import { EntriesQueries } from "contentful";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const products = await client.getEntries({ content_type: "productCard" });
  return products.items.map((item) => ({
    slug: String(item.fields.slug),
  }));
}

export default async function Page({ params }: PageProps) {
  const resolvedParams = await params;

  const res = await client.getEntries<ProductCardSkeleton>({
    content_type: "productCard",
    "fields.slug": resolvedParams.slug,
  } as EntriesQueries<ProductCardSkeleton, undefined>);
  const productData = res.items[0];
  if (!productData) {
    return notFound(); // will show 404
  }

  return (
    <div>
      <ImageSection
        productData={productData.fields as ProductCardSkeleton["fields"]}
      />
    </div>
  );
}
