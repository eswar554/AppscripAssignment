import React from "react";
import { Heart } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <article
      className="product-card"
      itemScope
      itemType="https://schema.org/Product"
    >
      <div className="product-image-wrapper">
        <img
          src={product.image}
          alt={`${product.title} product image`}
          className="product-image"
          itemProp="image"
          loading="lazy"
        />
        <button className="wishlist-btn" aria-label="Add to wishlist">
          <Heart size={20} />
        </button>
      </div>

      <div className="product-info">
        <h3 className="product-title" itemProp="name">
          {product.title}
        </h3>

        <div className="product-footer">
          <div className="product-meta">
            <a href="#signin" className="signin-link">
              Sign in
            </a>
            <span className="or-text">or</span>
            <a href="#create" className="create-link">
              Create an account
            </a>
            <span className="to-see">to see pricing</span>
          </div>
        </div>
      </div>

      <meta itemProp="price" content={product.price.toString()} />
      <meta itemProp="priceCurrency" content="USD" />
    </article>
  );
};


