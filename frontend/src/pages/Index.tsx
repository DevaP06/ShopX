import { Header } from "@/components/Header";
import { HeroBanner } from "@/components/HeroBanner";
import { CategoryBar } from "@/components/CategoryBar";
import { ProductGrid } from "@/components/ProductGrid";
import { DealsBanner } from "@/components/DealsBanner";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroBanner />
        <CategoryBar />
        <ProductGrid title="Today's Deals" />
        <DealsBanner />
        <ProductGrid title="Recommended for You" />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
