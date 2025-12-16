import { Search, ShoppingCart, User, MapPin, Menu } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Header = () => {
  return (
    <header className="bg-header text-header-foreground">
      {/* Main Header */}
      <div className="flex items-center gap-4 px-4 py-2">
        {/* Logo */}
        <div className="flex items-center gap-1 cursor-pointer hover:ring-1 hover:ring-header-foreground p-1 rounded">
          <span className="text-2xl font-bold">shop</span>
          <span className="text-2xl font-bold text-primary">zone</span>
        </div>

        {/* Delivery Location */}
        <div className="hidden md:flex items-center gap-1 cursor-pointer hover:ring-1 hover:ring-header-foreground p-1 rounded">
          <MapPin className="h-5 w-5" />
          <div className="flex flex-col text-xs">
            <span className="text-muted-foreground">Deliver to</span>
            <span className="font-bold">New York 10001</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 flex">
          <select className="bg-muted text-foreground px-2 py-2 rounded-l-md text-sm border-r border-border hidden lg:block">
            <option>All</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Home</option>
            <option>Books</option>
          </select>
          <Input 
            placeholder="Search ShopZone" 
            className="flex-1 rounded-none border-0 bg-card text-foreground h-10"
          />
          <Button className="rounded-l-none rounded-r-md bg-primary hover:bg-primary/90 px-4">
            <Search className="h-5 w-5" />
          </Button>
        </div>

        {/* Account */}
        <div className="hidden sm:flex flex-col cursor-pointer hover:ring-1 hover:ring-header-foreground p-1 rounded">
          <span className="text-xs">Hello, Sign in</span>
          <span className="text-sm font-bold">Account & Lists</span>
        </div>

        {/* Orders */}
        <div className="hidden md:flex flex-col cursor-pointer hover:ring-1 hover:ring-header-foreground p-1 rounded">
          <span className="text-xs">Returns</span>
          <span className="text-sm font-bold">& Orders</span>
        </div>

        {/* Cart */}
        <div className="flex items-center cursor-pointer hover:ring-1 hover:ring-header-foreground p-1 rounded">
          <div className="relative">
            <ShoppingCart className="h-8 w-8" />
            <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              3
            </span>
          </div>
          <span className="hidden sm:block font-bold ml-1">Cart</span>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="bg-nav px-4 py-2">
        <div className="flex items-center gap-4 text-sm overflow-x-auto">
          <button className="flex items-center gap-1 hover:ring-1 hover:ring-header-foreground p-1 rounded whitespace-nowrap">
            <Menu className="h-5 w-5" />
            <span className="font-bold">All</span>
          </button>
          <span className="hover:underline cursor-pointer whitespace-nowrap">Today's Deals</span>
          <span className="hover:underline cursor-pointer whitespace-nowrap">Customer Service</span>
          <span className="hover:underline cursor-pointer whitespace-nowrap">Registry</span>
          <span className="hover:underline cursor-pointer whitespace-nowrap">Gift Cards</span>
          <span className="hover:underline cursor-pointer whitespace-nowrap">Sell</span>
        </div>
      </nav>
    </header>
  );
};
