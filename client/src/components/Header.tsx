import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "@/hooks/useLanguage";
import { Button } from "@/components/ui/button";
import { useMobile } from "@/hooks/use-mobile";

const Header: React.FC = () => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useMobile();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: t("home") },
    { href: "#services", label: t("services") },
    { href: "#about", label: t("about") },
    { href: "#contact", label: t("contact") }
  ];

  return (
    <header className={`fixed w-full bg-white bg-opacity-95 shadow-md z-50 transition-all duration-300 ${isScrolled ? 'py-2' : 'py-4'}`}>
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/">
          <a className="flex items-center space-x-2">
            <div className="flex items-center">
              <img src="/images/evoco-circuit-logo-final.svg" alt="EVOCO Logo" className="h-10" />
            </div>
            <span className="text-primary-light font-poppins text-lg hidden sm:inline-block ml-1">
              {t("home") === "Home" ? "Digital Transformation Agency" : "數碼轉型顧問"}
            </span>
          </a>
        </Link>
        
        <div className="flex items-center">
          <nav className="hidden md:flex space-x-6 font-medium">
            {navLinks.map((link) => (
              <a 
                key={link.href} 
                href={link.href} 
                className="text-primary hover:text-primary-light transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          
          <div className="flex items-center ml-4 space-x-4">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center btn-primary"
            >
              {t("inquiry")}
            </a>
            <LanguageSwitcher className="ml-4" />
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMobileMenu}
              className="md:hidden text-primary text-2xl"
              aria-label="Toggle mobile menu"
            >
              <i className={`ri-${mobileMenuOpen ? 'close' : 'menu'}-line`}></i>
            </Button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden pb-4 pt-2 bg-white border-t mt-2">
          <nav className="flex flex-col space-y-4 container">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-primary hover:text-primary-light transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
