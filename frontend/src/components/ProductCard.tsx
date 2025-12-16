import { Star, Heart } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
  isPrime?: boolean;
}

export const ProductCard = ({ 
  name, 
  price, 
  originalPrice, 
  rating, 
  reviewCount, 
  image, 
  badge,
  isPrime 
}: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const discount = originalPrice ? Math.round((1 - price / originalPrice) * 100) : 0;

  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all group cursor-pointer border border-border">
      {/* Image Container */}
      <div className="relative aspect-square bg-muted p-4">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Wishlist Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setIsWishlisted(!isWishlisted);
          }}
          className="absolute top-2 right-2 p-2 bg-card/80 rounded-full hover:bg-card transition-colors"
        >
          <Heart 
            className={`h-5 w-5 transition-colors ${
              isWishlisted ? "fill-deal text-deal" : "text-muted-foreground"
            }`} 
          />
        </button>

        {/* Badge */}
        {badge && (
          <span className="absolute top-2 left-2 bg-deal text-deal-foreground text-xs font-bold px-2 py-1 rounded">
            {badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-sm font-medium text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
          {name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(rating) 
                    ? "fill-rating text-rating" 
                    : "text-border"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">({reviewCount.toLocaleString()})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-foreground">${price.toFixed(2)}</span>
          {originalPrice && (
            <>
              <span className="text-sm text-muted-foreground line-through">${originalPrice.toFixed(2)}</span>
              <span className="text-sm font-semibold text-deal">-{discount}%</span>
            </>
          )}
        </div>

        {/* Prime Badge */}
        {isPrime && (
          <div className="mt-2 flex items-center gap-1">
            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">prime</span>
            <span className="text-xs text-muted-foreground">FREE Delivery</span>
          </div>
        )}
      </div>
    </div>
  );
};
