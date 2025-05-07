import React, { useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import About from "@/components/About";
import Cta from "@/components/Cta";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/hooks/useLanguage";

const Home: React.FC = () => {
  const { language } = useLanguage();

  // Update document title based on language
  useEffect(() => {
    document.title = language === "en" 
      ? "EVOCO Digital Transformation Consultancy | IT Consulting for Hong Kong SMEs" 
      : "EVOCO 數碼轉型顧問 | 香港小企業 IT 顧問服務";
    
    // Add meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", language === "en"
        ? "EVOCO provides digital transformation, IT consulting, and cloud support services for small businesses in Hong Kong, helping you stay ahead of the competition."
        : "EVOCO 為香港小型企業提供數字化轉型、IT 顧問及雲端支援服務，助您企業數碼升級，快人一步。"
      );
    } else {
      const newMetaDescription = document.createElement("meta");
      newMetaDescription.setAttribute("name", "description");
      newMetaDescription.setAttribute("content", language === "en"
        ? "EVOCO provides digital transformation, IT consulting, and cloud support services for small businesses in Hong Kong, helping you stay ahead of the competition."
        : "EVOCO 為香港小型企業提供數字化轉型、IT 顧問及雲端支援服務，助您企業數碼升級，快人一步。"
      );
      document.head.appendChild(newMetaDescription);
    }
  }, [language]);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <About />
        <Cta />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Home;
