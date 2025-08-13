import client from "@/contentful";
import AddToCartSection from "@/src/components/AddToCartSection";
import ImageSection from "@/src/components/ImageSection";
import ProductAccordion from "@/src/components/ProductAccordion";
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
    <div className="">
      <div className=" lg:flex mx-auto  w-full ">
        <div className="lg:w-1/2 w-full">
          <ImageSection
            productData={productData.fields as ProductCardSkeleton["fields"]}
          />
        </div>
        <div className="w-1/2 h-screen flex flex-col justify-center items-center sticky top-0">
          <AddToCartSection
            productData={productData.fields as ProductCardSkeleton["fields"]}
          />
          <ProductAccordion
            productData={productData.fields as ProductCardSkeleton["fields"]}
          />
        </div>
      </div>
    </div>
  );
}
