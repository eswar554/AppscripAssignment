import React from "react";
import { Search, Heart, ShoppingBag, User, Menu } from "lucide-react";

interface HeaderProps {
  onMenuToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div className="header-content">
            <button
              className="menu-toggle"
              onClick={onMenuToggle}
              aria-label="Toggle menu"
            >
              <Menu size={24} />
            </button>

            <div className="logo">
              <h1>APPSCRIP</h1>
            </div>

            <div className="header-icons">
              <button aria-label="Search">
                <Search size={20} />
              </button>
              <button aria-label="Wishlist">
                <Heart size={20} />
              </button>
              <button aria-label="Shopping bag">
                <ShoppingBag size={20} />
              </button>
              <button aria-label="User account">
                <User size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <nav className="header-nav">
        <div className="container">
          <ul className="nav-links">
            <li>
              <a href="#shop">SHOP</a>
            </li>
            <li>
              <a href="#skills">SKILLS</a>
            </li>
            <li>
              <a href="#stories">STORIES</a>
            </li>
            <li>
              <a href="#about">ABOUT</a>
            </li>
            <li>
              <a href="#contact">CONTACT US</a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};