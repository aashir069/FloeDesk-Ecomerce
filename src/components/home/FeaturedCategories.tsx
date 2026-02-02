import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories } from '@/data/products';

const CategoryCard = ({ category }: { category: typeof categories[0] }) => {
  return (
    <Link
      to={`/products?category=${category.slug}`}
      className="group relative rounded-2xl overflow-hidden bg-card card-hover"
    >
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover product-image-zoom"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-heading text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
          {category.name}
        </h3>
        <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
          {category.description}
        </p>
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm text-muted-foreground">
            {category.productCount} products
          </span>
          <span className="flex items-center text-primary font-medium text-sm group-hover:underline">
            View Products
            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>

      {/* Hover Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </Link>
  );
};

const FeaturedCategories = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container-wide">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-h2 text-foreground mb-4">
            Explore Our <span className="text-primary">Product Categories</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our wide range of custom packaging solutions designed to meet 
            every business need, from retail to ecommerce.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
