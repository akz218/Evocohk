import React from "react";
import { useLanguage } from "@/hooks/useLanguage";

const Footer: React.FC = () => {
  const { t, language } = useLanguage();

  const services = [
    { label: t("digitalTransformation"), href: "#services" },
    { label: t("websiteBranding"), href: "#services" },
    { label: t("automationTools"), href: "#services" },
    { label: t("cloudEnvironment"), href: "#services" },
    { label: t("itSupport"), href: "#services" },
  ];

  const quickLinks = [
    { label: t("home"), href: "#home" },
    { label: t("services"), href: "#services" },
    { label: t("about"), href: "#about" },
    { label: t("contact"), href: "#contact" },
  ];

  const contactMethods = [
    { 
      icon: "ri-map-pin-line",
      label: t("officeAddressValue"),
    },
    { 
      icon: "ri-mail-line",
      label: t("emailValue"),
      href: `mailto:${t("emailValue")}`,
    },
    { 
      icon: "ri-phone-line",
      label: t("phoneValue"),
      href: `tel:${t("phoneValue").replace(/\s+/g, '')}`,
    },
    { 
      icon: "ri-whatsapp-line",
      label: "+852 5987 3760",
      href: "https://wa.me/85259873760",
    },
  ];

  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <span className="font-poppins font-bold text-2xl">EVOCO</span>
              <span className="font-poppins text-primary-lighter">
                {language === "en" ? "Digital Transformation" : "數碼轉型顧問"}
              </span>
            </div>
            <p className="mb-6 font-opensans">
              {language === "en" 
                ? "Professional IT consulting services, helping Hong Kong SMEs achieve digital transformation, enhancing efficiency and competitiveness."
                : "專業 IT 顧問服務，協助香港小型企業實現數碼轉型，提升效率與競爭力。"
              }
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-primary-lighter transition-colors" aria-label="Facebook">
                <i className="ri-facebook-fill text-xl"></i>
              </a>
              <a href="#" className="text-white hover:text-primary-lighter transition-colors" aria-label="LinkedIn">
                <i className="ri-linkedin-fill text-xl"></i>
              </a>
              <a href="#" className="text-white hover:text-primary-lighter transition-colors" aria-label="Instagram">
                <i className="ri-instagram-line text-xl"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6 font-poppins">{t("serviceItems")}</h3>
            <ul className="space-y-3 font-opensans">
              {services.map((service, index) => (
                <li key={index}>
                  <a href={service.href} className="hover:text-primary-lighter transition-colors">
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6 font-poppins">{t("quickLinks")}</h3>
            <ul className="space-y-3 font-opensans">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-primary-lighter transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6 font-poppins">{t("contactMethods")}</h3>
            <ul className="space-y-3 font-opensans">
              {contactMethods.map((contact, index) => (
                <li key={index} className="flex items-center">
                  <i className={`${contact.icon} mr-3`}></i>
                  {contact.href ? (
                    <a 
                      href={contact.href} 
                      className="hover:text-primary-lighter transition-colors"
                      target={contact.href.startsWith("https") ? "_blank" : undefined}
                      rel={contact.href.startsWith("https") ? "noopener noreferrer" : undefined}
                    >
                      {contact.label}
                    </a>
                  ) : (
                    <span>{contact.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-12 pt-8 text-center font-opensans">
          <p style={{ fontWeight: 'normal' }}>
            {language === "en" 
              ? "© 2025 EVOCO Digital Transformation Agency. All rights reserved." 
              : "© 2025 EVOCO 數碼轉型顧問. 版權所有."}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
