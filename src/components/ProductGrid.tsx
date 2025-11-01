import React from "react";
import { ProductCard } from "./ProductCard";
import { Product } from "../types";

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  isLoading,
}) => {
  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading products...</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="no-products">
        <p>No products found. Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="product-grid" itemScope itemType="https://schema.org/ItemList">
      {products.map((product, index) => (
        <div
          key={product.id}
          itemProp="itemListElement"
          itemScope
          itemType="https://schema.org/ListItem"
        >
          <ProductCard product={product} />
          <meta itemProp="position" content={(index + 1).toString()} />
        </div>
      ))}
    </div>
  );
};


