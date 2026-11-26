
'use client';

import { useState } from "react";

export default function ProductList() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    async function fetchProducts() {

        try {
            setLoading(true);

            const response = await fetch(
                "https://dummyjson.com/products"
            );

            const data = await response.json();

            setProducts(data.products);

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <h1>Product List</h1>

            <button onClick={fetchProducts}>
                Fetch Products
            </button>

            {loading && <h3>Loading...</h3>}

            {products.map((item) => (
                <h3 key={item.id}>
                    Name: {item.title} |
                    Price: ${item.price}
                </h3>
            ))}
        </div>
    );
}
