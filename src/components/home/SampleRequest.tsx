import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';

const industries = [
  'E-commerce / Retail',
  'Food & Beverage',
  'Beauty & Cosmetics',
  'Health & Supplements',
  'Fashion & Apparel',
  'Electronics & Tech',
  'Cannabis / CBD',
  'Jewelry & Accessories',
  'Home & Garden',
  'Toys & Games',
  'Pet Products',
  'Subscription Boxes',
  'Corporate / Promotional',
  'Wedding & Events',
  'Other',
];

const SampleRequest = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    website: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    quantity: '',
    industry: '',
    smsOptIn: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Sample request submitted! We\'ll be in touch soon.');
  };

  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }} />
      </div>

      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-primary-foreground">
            <h2 className="font-heading text-h2 mb-6">
              Request Your Free <span className="text-secondary">Sample Kit</span>
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
              Experience our quality firsthand. Fill out the form and we'll send you 
              samples of our most popular packaging products. Completely free!
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <span className="h-6 w-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold">✓</span>
                <span>Free shipping on all sample requests</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="h-6 w-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold">✓</span>
                <span>Sample cost refunded with order within 30 days</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="h-6 w-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold">✓</span>
                <span>Includes popular box styles and materials</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="h-6 w-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold">✓</span>
                <span>Personal consultation with packaging expert</span>
              </li>
            </ul>
          </div>

          {/* Form */}
          <div className="bg-card text-foreground rounded-2xl p-8 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    placeholder="John Smith"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="input-focus"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@company.com"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input-focus"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="input-focus"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input
                    id="companyName"
                    placeholder="Your Company"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="input-focus"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Shipping Address *</Label>
                <Input
                  id="address"
                  placeholder="123 Main Street"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="input-focus"
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    placeholder="New York"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="input-focus"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State *</Label>
                  <Input
                    id="state"
                    placeholder="NY"
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="input-focus"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zip">ZIP Code *</Label>
                  <Input
                    id="zip"
                    placeholder="10001"
                    required
                    value={formData.zip}
                    onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                    className="input-focus"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Estimated Quantity Needed</Label>
                  <Select
                    value={formData.quantity}
                    onValueChange={(value) => setFormData({ ...formData, quantity: value })}
                  >
                    <SelectTrigger className="input-focus">
                      <SelectValue placeholder="Select quantity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="100-499">100 - 499 units</SelectItem>
                      <SelectItem value="500-999">500 - 999 units</SelectItem>
                      <SelectItem value="1000-2499">1,000 - 2,499 units</SelectItem>
                      <SelectItem value="2500-4999">2,500 - 4,999 units</SelectItem>
                      <SelectItem value="5000+">5,000+ units</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="industry">Industry</Label>
                  <Select
                    value={formData.industry}
                    onValueChange={(value) => setFormData({ ...formData, industry: value })}
                  >
                    <SelectTrigger className="input-focus">
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      {industries.map((industry) => (
                        <SelectItem key={industry} value={industry.toLowerCase()}>
                          {industry}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="smsOptIn"
                  checked={formData.smsOptIn}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, smsOptIn: checked as boolean })
                  }
                />
                <label htmlFor="smsOptIn" className="text-sm text-muted-foreground leading-relaxed">
                  I agree to receive SMS updates about my order and promotional offers. 
                  Message & data rates may apply. Reply STOP to unsubscribe.
                </label>
              </div>

              <Button type="submit" variant="gold" size="lg" className="w-full">
                Request Free Sample Kit
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SampleRequest;
