import { getProduct } from "@/lib/api";
import Image from "next/image";

export async function generateMetadata({ params }) {
    const resolvedParams = await params;
    const product = await getProduct(resolvedParams.id);

    return {
        title: product.title,
        description: product.description,
    };
}

export default async function ProductDetails({ params }) {
    const resolvedParams = await params;
    const product = await getProduct(resolvedParams.id);

    return (
        <main>
            <h1>{product.title}</h1>

            <Image
                src={product.thumbnail}
                alt={product.title}
                width={300}
                height={300}
            />

            <p>Price: ${product.price}</p>

            <p>{product.description}</p>
        </main>
    );
}