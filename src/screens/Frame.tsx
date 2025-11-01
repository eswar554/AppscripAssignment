import { useState, useEffect } from "react";
import { Header } from "../components/Header";
import { Filters } from "../components/Filters";
import { ProductGrid } from "../components/ProductGrid";
import { Footer } from "../components/Footer";
import { fetchProducts, fetchCategories } from "../api/products";
import { ChevronDown } from "lucide-react";
import { Product } from "../types";

export const Frame = (): JSX.Element => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("recommended");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const [productsData, categoriesData] = await Promise.all([
          fetchProducts(),
          fetchCategories(),
        ]);
        setProducts(productsData);
        setFilteredProducts(productsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    let filtered = [...products];

    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (sortBy === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      filtered.reverse();
    }

    setFilteredProducts(filtered);
  }, [selectedCategory, sortBy, products]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  const toggleFilters = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  return (
    <div className="app">
      <Header onMenuToggle={toggleFilters} />

      <section className="hero">
        <div className="container">
          <h1>DISCOVER OUR PRODUCTS</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
            scelerisque. Dolor integer scelerisque nibh amet mi ut elementum
            dolor.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="controls">
          <div className="controls-left">
            <span className="items-count">{filteredProducts.length} ITEMS</span>
            <button className="filter-toggle" onClick={toggleFilters}>
              {isFilterOpen ? "HIDE FILTER" : "SHOW FILTER"}
            </button>
          </div>

          <div className="controls-right">
            <div className="sort-dropdown">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
              >
                <option value="recommended">RECOMMENDED</option>
                <option value="newest">NEWEST FIRST</option>
                <option value="popular">POPULAR</option>
                <option value="price-high">PRICE: HIGH TO LOW</option>
                <option value="price-low">PRICE: LOW TO HIGH</option>
              </select>
              <ChevronDown size={16} className="dropdown-icon" />
            </div>
          </div>
        </div>

        <div className="content-wrapper">
          <Filters
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            isOpen={isFilterOpen}
          />

          <main className="main-content">
            <ProductGrid products={filteredProducts} isLoading={isLoading} />
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};
