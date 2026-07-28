{
    
    interface Product{
        name:string,
        price:number,
        inStock:boolean
    }


    const getProductStatus = (product:Product):string =>{
        return `${product.name} is ${product.inStock ? "in stock" : "out of stock"}`;  
    }

    const product1:Product = {
        name: "Laptop",
        price: 1000,
        inStock: true
    }

    const a: string = getProductStatus(product1);
    // "Laptop is in stock."
    console.log(a);
}