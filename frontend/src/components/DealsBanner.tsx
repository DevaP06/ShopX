import { Clock, Zap } from "lucide-react";

export const DealsBanner = () => {
  return (
    <section className="py-8 px-4 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-secondary-foreground">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary rounded-full">
              <Zap className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Lightning Deals</h3>
              <p className="opacity-90">Limited time offers - Don't miss out!</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 bg-secondary-foreground/10 px-4 py-2 rounded-lg">
            <Clock className="h-5 w-5" />
            <span className="font-mono text-lg font-bold">12:34:56</span>
            <span className="text-sm">remaining</span>
          </div>

          <button className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors">
            View All Deals
          </button>
        </div>
      </div>
    </section>
  );
};
