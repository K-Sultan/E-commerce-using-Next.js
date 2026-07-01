import { getProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";

export default async function Home() {
  const products = await getProducts();

  return (
    <main>
      <h1>Our Products</h1>

      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </main>
  );
}