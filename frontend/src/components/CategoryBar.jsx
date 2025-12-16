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
    <div className="bg-white py-6 px-4 -mt-16 relative z-20 shadow-sm">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
          {categories.map((category) => (
            <div 
              key={category.name}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-gray-50 hover:bg-blue-50 cursor-pointer transition-all hover:scale-105 border border-gray-200 hover:border-blue-300"
            >
              <div className="p-3 bg-blue-100 rounded-full">
                <category.icon className="h-6 w-6 text-blue-600" />
              </div>
              <span className="text-xs text-center font-medium text-gray-800">{category.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
