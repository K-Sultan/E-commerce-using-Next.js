import Link from "next/link";

export default function Navbar() {
    return (
        <nav>
            <Link href="/">Home</Link>

            {" | "}

            <Link href="/products">Products</Link>

            {" | "}

            <Link href="/about">About</Link>
        </nav>
    );
}