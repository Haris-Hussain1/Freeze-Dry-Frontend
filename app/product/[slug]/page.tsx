import ProductDetails from "@/src/storefront/ProductDetails";

export default async function ProductSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <ProductDetails slug={slug} />;
}
