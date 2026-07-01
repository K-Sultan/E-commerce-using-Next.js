import Link from "next/link";
import Image from "next/image";

export default function ProductCard({ product }) {
    return (
        <Link href={`/product/${product.id}`}>
            <div
                style={{
                    border: "1px solid #ddd",
                    padding: "20px",
                    marginBottom: "20px",
                    width: "300px",
                    cursor: "pointer",
                }}
            >
                <Image
                    src={product.thumbnail}
                    alt={product.title}
                    width={150}
                    height={150}
                />

                <h3>{product.title}</h3>

                <p>${product.price}</p>
            </div>
        </Link>
    );
}