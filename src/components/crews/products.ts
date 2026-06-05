import premiumShirt from "@/assets/premium-shirt.jpg";
import casualShirt from "@/assets/casual-shirt.jpg";
import formalShirt from "@/assets/formal-shirt.jpg";
import polo from "@/assets/polo.jpg";
import tshirt from "@/assets/tshirt.jpg";
import trousers from "@/assets/trousers.jpg";
import jeans from "@/assets/jeans.jpg";
import belt from "@/assets/belt.jpg";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: string;
  priceFrom?: boolean;
  image: string;
  rating?: number;
};

export const collections: Product[] = [
  { id: "premium-shirt", name: "Premium Shirt", category: "Shirts", price: "₹999", priceFrom: true, image: premiumShirt },
  { id: "casual-shirt", name: "Casual Shirt", category: "Shirts", price: "₹899", priceFrom: true, image: casualShirt },
  { id: "formal-shirt", name: "Formal Shirt", category: "Shirts", price: "₹1199", priceFrom: true, image: formalShirt },
  { id: "polo", name: "Polo T-Shirt", category: "T-Shirts", price: "₹799", priceFrom: true, image: polo },
  { id: "tshirt", name: "Premium T-Shirt", category: "T-Shirts", price: "₹699", priceFrom: true, image: tshirt },
  { id: "trousers", name: "Trousers", category: "Bottoms", price: "₹1299", priceFrom: true, image: trousers },
  { id: "jeans", name: "Jeans", category: "Bottoms", price: "₹1499", priceFrom: true, image: jeans },
  { id: "belt", name: "Leather Belt", category: "Accessories", price: "₹599", priceFrom: true, image: belt },
];

export const bestSellers: Product[] = [
  { id: "bs-premium-shirt", name: "Premium Shirt", category: "Shirts", price: "₹1299", image: premiumShirt, rating: 4.9 },
  { id: "bs-formal-shirt", name: "Formal Shirt", category: "Shirts", price: "₹1499", image: formalShirt, rating: 4.8 },
  { id: "bs-polo", name: "Polo T-Shirt", category: "T-Shirts", price: "₹999", image: polo, rating: 4.9 },
  { id: "bs-trousers", name: "Tailored Trousers", category: "Bottoms", price: "₹1599", image: trousers, rating: 4.7 },
  { id: "bs-belt", name: "Gold Buckle Belt", category: "Accessories", price: "₹899", image: belt, rating: 5.0 },
  { id: "bs-jeans", name: "Indigo Jeans", category: "Bottoms", price: "₹1799", image: jeans, rating: 4.8 },
];