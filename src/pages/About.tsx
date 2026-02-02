import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Users, Award, Leaf, Globe, Target, Heart } from 'lucide-react';

const values = [
  {
    icon: Award,
    title: 'Quality First',
    description: 'We never compromise on quality. Every product is crafted with premium materials and rigorous quality control.',
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'We are committed to eco-friendly practices, offering recyclable and biodegradable packaging options.',
  },
  {
    icon: Users,
    title: 'Customer Focus',
    description: 'Your success is our priority. We provide dedicated support and custom solutions for every client.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Serving businesses worldwide with reliable shipping and consistent quality across borders.',
  },
  {
    icon: Target,
    title: 'Innovation',
    description: 'Constantly evolving our products and processes to meet the changing needs of modern businesses.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'We love what we do, and it shows in every box, bag, and label we produce.',
  },
];

const stats = [
  { value: '10,000+', label: 'Happy Customers' },
  { value: '50M+', label: 'Products Delivered' },
  { value: '99.9%', label: 'On-Time Delivery' },
  { value: '24/7', label: 'Customer Support' },
];

const About = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 bg-primary overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
          </div>
          <div className="container-wide relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-heading text-display text-primary-foreground mb-6">
                About <span className="text-secondary">FloeDesk</span>
              </h1>
              <p className="text-xl text-primary-foreground/90 leading-relaxed">
                We are on a mission to help brands make lasting impressions through premium, 
                customizable packaging solutions that are as sustainable as they are stunning.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-background">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-heading text-h2 text-foreground mb-6">
                  Our <span className="text-primary">Story</span>
                </h2>
                <div className="section-divider mb-6" />
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Founded in 2015, FloeDesk started with a simple idea: packaging should be more than 
                  just a box. It should tell your brand's story, delight your customers, and do so 
                  responsibly.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  What began as a small operation serving local businesses has grown into a trusted 
                  partner for over 10,000 brands worldwide. From startups to Fortune 500 companies, 
                  we have helped businesses of all sizes create packaging that stands out.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Today, we offer a comprehensive range of packaging solutions, from eco-friendly 
                  mailer boxes to luxury rigid packaging, all customizable to perfectly represent 
                  your brand.
                </p>
                <Link to="/products">
                  <Button variant="teal" size="lg">
                    Explore Our Products
                  </Button>
                </Link>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop"
                  alt="FloeDesk warehouse"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-secondary text-secondary-foreground p-6 rounded-xl shadow-xl">
                  <span className="block text-3xl font-bold">10+</span>
                  <span className="text-sm">Years of Excellence</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-muted">
          <div className="container-wide">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <span className="block font-heading text-4xl font-bold text-primary mb-2">
                    {stat.value}
                  </span>
                  <span className="text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-background">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 className="font-heading text-h2 text-foreground mb-4">
                Our <span className="text-primary">Values</span>
              </h2>
              <div className="section-divider mb-6" />
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                These core principles guide everything we do, from product development to customer service.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="bg-card border border-border rounded-xl p-8 card-hover"
                >
                  <div className="h-14 w-14 rounded-xl bg-accent flex items-center justify-center mb-6">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary">
          <div className="container-wide text-center">
            <h2 className="font-heading text-h2 text-primary-foreground mb-4">
              Ready to Elevate Your Packaging?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of brands that trust FloeDesk for their packaging needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/products">
                <Button variant="gold" size="xl">
                  Browse Products
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="heroOutline" size="xl">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
