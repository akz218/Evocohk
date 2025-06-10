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
import SEOHead from "@/components/SEOHead";
import SEOToolsSection from "@/components/SEOToolsSection";
import { useLanguage } from "@/hooks/useLanguage";

const Home: React.FC = () => {
  const { language } = useLanguage();

  // Update SEO meta tags based on language
  useEffect(() => {
    const updateMetaTag = (name: string, content: string) => {
      let metaTag = document.querySelector(`meta[name="${name}"]`);
      if (metaTag) {
        metaTag.setAttribute("content", content);
      } else {
        metaTag = document.createElement("meta");
        metaTag.setAttribute("name", name);
        metaTag.setAttribute("content", content);
        document.head.appendChild(metaTag);
      }
    };

    const updateOGTag = (property: string, content: string) => {
      let ogTag = document.querySelector(`meta[property="${property}"]`);
      if (ogTag) {
        ogTag.setAttribute("content", content);
      }
    };

    if (language === "en") {
      document.title = "EVOCO Digital Transformation Agency | IT Consulting for Hong Kong SMEs";
      document.documentElement.setAttribute("lang", "en-HK");
      
      updateMetaTag("description", "EVOCO provides professional digital transformation, IT consulting, website development, and cloud services for Hong Kong small businesses. 18+ years experience helping SMEs achieve digital success.");
      updateMetaTag("keywords", "Hong Kong IT consultant,digital transformation,SME IT support,website development,cloud services,automation tools,IT architecture,EVOCO,Hong Kong technology consultant");
      
      updateOGTag("og:title", "EVOCO Digital Transformation Agency | IT Consulting for Hong Kong SMEs");
      updateOGTag("og:description", "Professional digital transformation and IT consulting services for Hong Kong small businesses. 18+ years experience in helping SMEs achieve digital success.");
    } else {
      document.title = "EVOCO 數碼轉型顧問 | 香港中小企IT顧問服務專家";
      document.documentElement.setAttribute("lang", "zh-HK");
      
      updateMetaTag("description", "EVOCO提供專業數碼轉型顧問服務，為香港中小企業提供IT支援、網站建設、雲端架構、自動化工具等全方位解決方案。18年IT經驗，助您企業數碼升級。");
      updateMetaTag("keywords", "香港IT顧問,數碼轉型,中小企IT支援,網站建設,雲端服務,自動化工具,IT架構設計,EVOCO,香港科技顧問");
      
      updateOGTag("og:title", "EVOCO 數碼轉型顧問 | 香港中小企IT顧問服務專家");
      updateOGTag("og:description", "EVOCO提供專業數碼轉型顧問服務，為香港中小企業提供IT支援、網站建設、雲端架構等全方位解決方案。18年IT經驗，助您企業數碼升級。");
    }

    // Track language change for analytics
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'language_change', {
        'language': language,
        'page_title': document.title
      });
    }
  }, [language]);

  return (
    <>
      <SEOHead />
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <About />
        <SEOToolsSection />
        <Cta />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Home;
