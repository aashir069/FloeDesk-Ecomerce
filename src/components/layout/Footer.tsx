import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      {/* Newsletter Section */}
      <div className="bg-primary py-12">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-2xl font-bold text-primary-foreground">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-primary-foreground/80 mt-1">
                Get exclusive deals, new product updates, and packaging tips
              </p>
            </div>
            <form className="flex w-full md:w-auto gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-primary-foreground text-foreground border-0 min-w-[280px]"
              />
              <Button variant="gold" size="lg">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <Link to="/" className="inline-block">
                <h2 className="font-heading text-3xl font-bold text-primary-foreground">
                  Floe<span className="text-secondary">Desk</span>
                </h2>
              </Link>
              <p className="mt-4 text-primary-foreground/70 leading-relaxed max-w-sm">
                Premium packaging solutions that elevate your brand. From custom boxes to eco-friendly options, we deliver quality packaging that makes an impression.
              </p>
              <div className="flex items-center gap-4 mt-6">
                <a
                  href="#"
                  className="h-10 w-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="h-10 w-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary transition-colors"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="h-10 w-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="h-10 w-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-secondary transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Products */}
            <div>
              <h4 className="font-heading font-semibold text-lg mb-4">Products</h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/products?category=mailer-boxes" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    Mailer Boxes
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=rigid-boxes" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    Rigid Boxes
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=tuck-boxes" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    Tuck Boxes
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=labels-stickers" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    Labels & Stickers
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=mylar-bags" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    Mylar Bags
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=eco-friendly" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    Eco-Friendly
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-heading font-semibold text-lg mb-4">Company</h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/about" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link to="/careers" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="/sustainability" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    Sustainability
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-heading font-semibold text-lg mb-4">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-primary-foreground/70">
                    123 Packaging Street<br />
                    New York, NY 10001
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-secondary flex-shrink-0" />
                  <a href="tel:1-800-555-0123" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    1-800-555-0123
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-secondary flex-shrink-0" />
                  <a href="mailto:hello@floedesk.com" className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    hello@floedesk.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10 py-6">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-primary-foreground/50 text-sm">
              © 2024 FloeDesk. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link to="/privacy" className="text-primary-foreground/50 hover:text-secondary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-primary-foreground/50 hover:text-secondary transition-colors">
                Terms of Service
              </Link>
              <Link to="/shipping" className="text-primary-foreground/50 hover:text-secondary transition-colors">
                Shipping Policy
              </Link>
              <Link to="/returns" className="text-primary-foreground/50 hover:text-secondary transition-colors">
                Returns
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
