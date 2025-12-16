import { Smartphone, Shirt, Home, BookOpen, Dumbbell, Gamepad2, Gift, Car } from "lucide-react";

const categories = [
  { name: "Electronics", icon: Smartphone },
  { name: "Fashion", icon: Shirt },
  { name: "Home & Kitchen", icon: Home },
  { name: "Books", icon: BookOpen },
  { name: "Sports", icon: Dumbbell },
  { name: "Gaming", icon: Gamepad2 },
  { name: "Gifts", icon: Gift },
  { name: "Automotive", icon: Car },
];

export const CategoryBar = () => {
  return (
    <div className="bg-card py-6 px-4 -mt-16 relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
          {categories.map((category) => (
            <div 
              key={category.name}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-muted hover:bg-primary/10 cursor-pointer transition-all hover:scale-105"
            >
              <div className="p-3 bg-primary/10 rounded-full">
                <category.icon className="h-6 w-6 text-primary" />
              </div>
              <span className="text-xs text-center font-medium text-foreground">{category.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
