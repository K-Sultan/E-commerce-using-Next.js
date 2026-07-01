export async function getProducts(params) {
    const response = await fetch("https://dummyjson.com/products", {
        cache: "force-cache",//req 9  fetch once , reuse it
    });

    if (!response.ok) {
        throw new Error("Failed to fetch")
    }

    const data = await response.json();
    return data.products;
}

export async function getProduct(id) {
    const response = await fetch(`https://dummyjson.com/products/${id}`,
        {
            next: {
                revalidate: 60,
            },
        });

    if (!response.ok) {
        throw new Error("Failed to fetch product");
    }

    const data = await response.json();
    return data;
}