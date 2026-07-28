{
    const getProductStatus = (product) => {
        return `${product.name} is ${product.inStock ? "in stock" : "out of stock"}`;
    };
    const product1 = {
        name: "Laptop",
        price: 1000,
        inStock: true
    };
    const a = getProductStatus(product1);
    // "Laptop is in stock."
    console.log(a);
}
