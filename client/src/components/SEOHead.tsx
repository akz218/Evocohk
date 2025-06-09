import { useEffect } from 'react';
import { useLanguage } from '@/hooks/useLanguage';

const SEOHead: React.FC = () => {
  const { language } = useLanguage();

  useEffect(() => {
    // Add structured data for services
    const serviceStructuredData = {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": language === "en" ? "IT Consulting Services" : "IT顧問服務",
      "provider": {
        "@type": "Organization",
        "name": "EVOCO Digital Transformation Agency",
        "alternateName": "EVOCO 數碼轉型顧問"
      },
      "areaServed": {
        "@type": "City",
        "name": "Hong Kong"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": language === "en" ? "Digital Transformation Services" : "數碼轉型服務",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": language === "en" ? "Digital Transformation Consulting" : "數碼轉型顧問",
              "description": language === "en" 
                ? "Comprehensive digital strategy development for small businesses"
                : "為小企業制定全面的數碼策略"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": language === "en" ? "Website Development" : "網站建設",
              "description": language === "en"
                ? "Professional website design and development with SEO optimization"
                : "專業網站設計開發，包含SEO優化"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": language === "en" ? "Cloud Infrastructure" : "雲端基礎設施",
              "description": language === "en"
                ? "Cloud setup and management for modern businesses"
                : "為現代企業提供雲端設置和管理"
            }
          }
        ]
      }
    };

    // Remove existing structured data and add new one
    const existingScript = document.querySelector('script[type="application/ld+json"][data-service]');
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-service', 'true');
    script.textContent = JSON.stringify(serviceStructuredData);
    document.head.appendChild(script);

    // Add breadcrumb structured data
    const breadcrumbData = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": language === "en" ? "Home" : "首頁",
          "item": "https://evoco.hk/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": language === "en" ? "Services" : "服務",
          "item": "https://evoco.hk/#services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": language === "en" ? "About" : "關於我們",
          "item": "https://evoco.hk/#about"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": language === "en" ? "Contact" : "聯絡我們",
          "item": "https://evoco.hk/#contact"
        }
      ]
    };

    const existingBreadcrumb = document.querySelector('script[type="application/ld+json"][data-breadcrumb]');
    if (existingBreadcrumb) {
      existingBreadcrumb.remove();
    }

    const breadcrumbScript = document.createElement('script');
    breadcrumbScript.type = 'application/ld+json';
    breadcrumbScript.setAttribute('data-breadcrumb', 'true');
    breadcrumbScript.textContent = JSON.stringify(breadcrumbData);
    document.head.appendChild(breadcrumbScript);

    return () => {
      const serviceScript = document.querySelector('script[data-service]');
      const breadcrumbScript = document.querySelector('script[data-breadcrumb]');
      if (serviceScript) serviceScript.remove();
      if (breadcrumbScript) breadcrumbScript.remove();
    };
  }, [language]);

  return null;
};

export default SEOHead;