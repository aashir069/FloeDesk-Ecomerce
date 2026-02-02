import { Truck, Palette, Leaf, Clock, Shield, HeartHandshake } from 'lucide-react';

const features = [
  {
    icon: Palette,
    title: 'Custom Designs',
    description: 'Full-color printing with unlimited design options. Our team helps bring your vision to life.',
  },
  {
    icon: Truck,
    title: 'Fast Shipping',
    description: 'Quick turnaround times with reliable delivery. Free shipping on orders over $500.',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly',
    description: 'Sustainable packaging options made from recycled and biodegradable materials.',
  },
  {
    icon: Clock,
    title: 'Quick Turnaround',
    description: 'Most orders ship within 5-7 business days. Rush options available.',
  },
  {
    icon: Shield,
    title: 'Quality Guaranteed',
    description: "Premium materials and print quality. 100% satisfaction guarantee on every order.",
  },
  {
    icon: HeartHandshake,
    title: 'Expert Support',
    description: 'Dedicated packaging specialists ready to help with design and ordering.',
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container-wide">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-h2 text-foreground mb-4">
            Why Choose <span className="text-primary">FloeDesk</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We combine premium quality, competitive pricing, and exceptional service 
            to deliver packaging that exceeds expectations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg"
            >
              {/* Icon */}
              <div className="h-14 w-14 rounded-xl bg-accent flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <feature.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>

              {/* Content */}
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
