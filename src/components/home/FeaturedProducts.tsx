import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { products, type Product } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

const ProductCard = ({ product }: { product: Product }) => {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images[0],
      sku: product.sku,
    });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group relative rounded-2xl overflow-hidden bg-card border border-border card-hover"
    >
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {product.isNew && (
          <Badge className="badge-new">New</Badge>
        )}
        {product.isSale && (
          <Badge className="badge-sale">Sale</Badge>
        )}
        {product.isEco && (
          <Badge className="badge-eco">Eco</Badge>
        )}
      </div>

      {/* Quick Actions */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          size="iconSm"
          variant="secondary"
          className="bg-card/90 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground"
          onClick={handleAddToCart}
        >
          <ShoppingCart className="h-4 w-4" />
        </Button>
        <Button
          size="iconSm"
          variant="secondary"
          className="bg-card/90 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground"
        >
          <Eye className="h-4 w-4" />
        </Button>
      </div>

      {/* Image */}
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover product-image-zoom"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        <span className="text-xs text-muted-foreground uppercase tracking-wide">
          {product.category}
        </span>

        {/* Title */}
        <h3 className="font-heading font-semibold text-foreground mt-1 group-hover:text-primary transition-colors line-clamp-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-secondary fill-secondary'
                    : 'text-muted-foreground'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-bold text-primary">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-sm text-muted-foreground">
            {product.priceRange}
          </span>
        </div>

        {/* MOQ */}
        <p className="text-xs text-muted-foreground mt-2">
          Min. Order: {product.minOrderQty} units
        </p>
      </div>
    </Link>
  );
};

const FeaturedProducts = () => {
  const featuredProducts = products.slice(0, 6);

  return (
    <section className="py-20 bg-muted/50">
      <div className="container-wide">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-h2 text-foreground mb-4">
            Popular <span className="text-primary">Products</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our best-selling packaging solutions trusted by thousands of businesses worldwide.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Link to="/products">
            <Button variant="tealOutline" size="lg">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
export { ProductCard };
