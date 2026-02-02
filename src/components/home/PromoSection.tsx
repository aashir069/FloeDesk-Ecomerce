import { Package, Percent, Zap, Award } from 'lucide-react';

const PromoSection = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-secondary/10 via-background to-primary/5 border-y border-border">
      <div className="container-wide">
        {/* Main Promo Banner */}
        <div className="relative rounded-3xl bg-card border border-border overflow-hidden mb-12">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
          
          <div className="relative p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary-foreground rounded-full px-4 py-2 mb-4">
                <Percent className="h-4 w-4 text-secondary" />
                <span className="text-sm font-semibold">Volume Discounts</span>
              </div>
              <h2 className="font-heading text-h2 text-foreground mb-4">
                More Products, <span className="text-primary">More Savings</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                Order in bulk and save up to 40% on your packaging. The more you order, 
                the more you save. Perfect for growing businesses.
              </p>
            </div>

            {/* Discount Tiers */}
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-accent rounded-xl p-4 text-center min-w-[100px]">
                <span className="block text-2xl font-bold text-primary">10%</span>
                <span className="text-xs text-muted-foreground">100+ units</span>
              </div>
              <div className="bg-accent rounded-xl p-4 text-center min-w-[100px]">
                <span className="block text-2xl font-bold text-primary">20%</span>
                <span className="text-xs text-muted-foreground">250+ units</span>
              </div>
              <div className="bg-accent rounded-xl p-4 text-center min-w-[100px]">
                <span className="block text-2xl font-bold text-primary">30%</span>
                <span className="text-xs text-muted-foreground">500+ units</span>
              </div>
              <div className="bg-secondary rounded-xl p-4 text-center min-w-[100px]">
                <span className="block text-2xl font-bold text-secondary-foreground">40%</span>
                <span className="text-xs text-secondary-foreground/80">1000+ units</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-6 rounded-2xl bg-card border border-border">
            <Package className="h-10 w-10 text-primary mx-auto mb-3" />
            <span className="block text-3xl font-bold text-foreground">1M+</span>
            <span className="text-muted-foreground">Boxes Shipped</span>
          </div>
          <div className="text-center p-6 rounded-2xl bg-card border border-border">
            <Award className="h-10 w-10 text-primary mx-auto mb-3" />
            <span className="block text-3xl font-bold text-foreground">99.5%</span>
            <span className="text-muted-foreground">Satisfaction Rate</span>
          </div>
          <div className="text-center p-6 rounded-2xl bg-card border border-border">
            <Zap className="h-10 w-10 text-primary mx-auto mb-3" />
            <span className="block text-3xl font-bold text-foreground">5 Days</span>
            <span className="text-muted-foreground">Avg. Turnaround</span>
          </div>
          <div className="text-center p-6 rounded-2xl bg-card border border-border">
            <Percent className="h-10 w-10 text-primary mx-auto mb-3" />
            <span className="block text-3xl font-bold text-foreground">40%</span>
            <span className="text-muted-foreground">Max Bulk Savings</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;
