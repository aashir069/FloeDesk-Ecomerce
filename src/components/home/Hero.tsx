import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1553531384-397c80973a0b?w=1920&auto=format&fit=crop"
          alt="Premium packaging solutions"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-secondary/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-teal-300/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className="container-wide relative z-10">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 animate-fade-in-up">
            <Sparkles className="h-4 w-4 text-secondary" />
            <span className="text-primary-foreground text-sm font-medium">
              Premium Custom Packaging
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-heading text-display text-primary-foreground mb-6 animate-fade-in-up stagger-1 text-shadow-lg">
            Packaging Solutions That{' '}
            <span className="text-secondary">Define Your Brand</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed max-w-2xl animate-fade-in-up stagger-2">
            From eco-friendly mailer boxes to luxury rigid packaging, we craft custom solutions 
            that elevate your products and delight your customers. Fast turnaround, competitive pricing.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 animate-fade-in-up stagger-3">
            <Link to="/products">
              <Button variant="hero" size="xl" className="group">
                Browse Catalog
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="heroOutline" size="xl">
                Request Quote
              </Button>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center gap-8 mt-12 pt-8 border-t border-primary-foreground/20 animate-fade-in-up stagger-4">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-sm font-bold text-secondary-foreground border-2 border-primary"
                  >
                    ★
                  </div>
                ))}
              </div>
              <div className="text-primary-foreground">
                <span className="font-semibold">4.9/5</span>
                <span className="text-primary-foreground/70 text-sm ml-1">(2,500+ reviews)</span>
              </div>
            </div>
            <div className="text-primary-foreground">
              <span className="font-semibold">10,000+</span>
              <span className="text-primary-foreground/70 text-sm ml-1">Happy Customers</span>
            </div>
            <div className="text-primary-foreground">
              <span className="font-semibold">5-7 Day</span>
              <span className="text-primary-foreground/70 text-sm ml-1">Fast Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
