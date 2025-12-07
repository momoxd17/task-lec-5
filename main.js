const products = [
	{ name: "Laptop", category: "Electronics", price: 25000, inStock: true, rating: 4.7 },
	{ name: "Smartphone", category: "Electronics", price: 15000, inStock: false, rating: 4.2 },
	{ name: "Smart Watch", category: "Electronics", price: 900, inStock: true, rating: 4.5 },
	{ name: "Headphones", category: "Electronics", price: 800, inStock: true, rating: 3.9 },
	{ name: "T-shirt", category: "Clothing", price: 350, instock: true, rating: 4.1 },
	{ name: "Sneakers", category: "Clothing", price: 900, inStock: false, rating: 4.6 },
	{ name: "Jacket", category: "Clothing", price: 1200, inStock: true, rating: 4.8 },
	{ name: "Backpack", category: "Accessories", price: 500, inStock: true, rating: 4.3 },
	{ name: "Sunglasses", category: "Accessories", price: 700, inStock: false, rating: 3.7 },
];
let electronics = products.filter(product => product.category === "Electronics" && product.price > 1000 && product.inStock && product.rating >= 4.5)
let clothing = products.filter(product => product.category === "Clothing" && product.price < 5000 && product.inStock)
console.log("Electronics:", electronics);
console.log("Clothing:", clothing);
