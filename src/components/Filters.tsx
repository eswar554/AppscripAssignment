import React from "react";
import { ChevronDown } from "lucide-react";

interface FiltersProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  isOpen: boolean;
}

export const Filters: React.FC<FiltersProps> = ({
  categories,
  selectedCategory,
  onCategoryChange,
  isOpen,
}) => {
  const [expandedSections, setExpandedSections] = React.useState<Set<string>>(
    new Set(["category"])
  );

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  return (
    <aside className={`filters ${isOpen ? "filters-open" : ""}`}>
      <div className="filters-header">
        <input type="checkbox" id="customizable" />
        <label htmlFor="customizable">CUSTOMIZABLE</label>
      </div>

      <div className="filter-section">
        <button
          className="filter-section-header"
          onClick={() => toggleSection("category")}
        >
          <span>CATEGORY</span>
          <ChevronDown
            size={16}
            className={expandedSections.has("category") ? "rotate-180" : ""}
          />
        </button>
        {expandedSections.has("category") && (
          <div className="filter-section-content">
            <label className="filter-option">
              <input
                type="radio"
                name="category"
                checked={selectedCategory === "all"}
                onChange={() => onCategoryChange("all")}
              />
              <span>All</span>
            </label>
            {categories.map((category) => (
              <label key={category} className="filter-option">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === category}
                  onChange={() => onCategoryChange(category)}
                />
                <span>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="filter-section">
        <button
          className="filter-section-header"
          onClick={() => toggleSection("filter")}
        >
          <span>FILTER BY</span>
          <ChevronDown
            size={16}
            className={expandedSections.has("filter") ? "rotate-180" : ""}
          />
        </button>
      </div>
    </aside>
  );
};