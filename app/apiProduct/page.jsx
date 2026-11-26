
async function productList() {

    let data = await fetch("https://dummyjson.com/products");

    data = await data.json();

    return data.products;
}

export default async function Page() {

    const products = await productList();

    return (
        <div>
            <h1>Product List:</h1>

            {products.map((item) => (
                <h3 key={item.id}>
                    Name: {item.title} |
                    Price: ${item.price}
                </h3>
            ))}

            
        </div>
    );
}


