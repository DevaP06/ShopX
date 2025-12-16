import { ProductCard } from "./ProductCard";

const products = [
  {
    id: 1,
    name: "Apple AirPods Pro (2nd Generation) Wireless Earbuds",
    price: 189.99,
    originalPrice: 249.99,
    rating: 4.7,
    reviewCount: 125432,
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=400&fit=crop",
    badge: "Best Seller",
    isPrime: true,
  },
  {
    id: 2,
    name: "Samsung 65\" Class OLED 4K Smart TV",
    price: 1299.99,
    originalPrice: 1799.99,
    rating: 4.5,
    reviewCount: 8923,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
    badge: "Deal",
    isPrime: true,
  },
  {
    id: 3,
    name: "Nike Air Max 270 Running Shoes - Men's",
    price: 129.99,
    originalPrice: 159.99,
    rating: 4.4,
    reviewCount: 34521,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    isPrime: true,
  },
  {
    id: 4,
    name: "Instant Pot Duo 7-in-1 Electric Pressure Cooker",
    price: 79.99,
    originalPrice: 119.99,
    rating: 4.8,
    reviewCount: 234567,
    image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop",
    badge: "#1 Best Seller",
    isPrime: true,
  },
  {
    id: 5,
    name: "Sony WH-1000XM5 Wireless Noise Canceling Headphones",
    price: 328.00,
    originalPrice: 399.99,
    rating: 4.6,
    reviewCount: 18432,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    isPrime: true,
  },
  {
    id: 6,
    name: "Kindle Paperwhite (16GB) - Signature Edition",
    price: 149.99,
    originalPrice: 189.99,
    rating: 4.7,
    reviewCount: 89432,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop",
    badge: "Amazon Choice",
    isPrime: true,
  },
  {
    id: 7,
    name: "Dyson V15 Detect Cordless Vacuum Cleaner",
    price: 649.99,
    originalPrice: 749.99,
    rating: 4.5,
    reviewCount: 5621,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&h=400&fit=crop",
    isPrime: true,
  },
  {
    id: 8,
    name: "Apple Watch Series 9 GPS 45mm Smart Watch",
    price: 379.99,
    originalPrice: 429.99,
    rating: 4.8,
    reviewCount: 67234,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop",
    badge: "New",
    isPrime: true,
  },
];

interface ProductGridProps {
  title: string;
}

export const ProductGrid = ({ title }: ProductGridProps) => {
  return (
    <section className="py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground">{title}</h2>
          <a href="#" className="text-primary hover:underline text-sm font-medium">
            See all deals
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};
