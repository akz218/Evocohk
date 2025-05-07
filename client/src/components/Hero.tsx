import React from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { Button } from "@/components/ui/button";

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center pt-16" 
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1536599018102-9f803c140fc1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div className="absolute inset-0 bg-primary bg-opacity-70"></div>
      <div className="container mx-auto py-16 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-poppins">
            {t("heroTitle").split(',')[0]}
            <br />
            <span className="text-primary-lighter">{t("heroTitle").includes(',') ? t("heroTitle").split(',')[1] : ''}</span>
          </h1>
          <p className="text-white text-xl md:text-2xl mb-10 font-opensans">
            {t("heroSubtitle")}
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <Button
              className="flex items-center justify-center bg-white text-primary hover:bg-primary-lighter hover:text-white transition-colors px-8 py-6 rounded-md font-semibold text-lg"
              asChild
            >
              <a href="#contact">
                <i className="ri-mail-send-line mr-2"></i> {t("getInTouch")}
              </a>
            </Button>
            <Button
              className="flex items-center justify-center bg-[#25D366] text-white hover:bg-[#128C7E] transition-colors px-8 py-6 rounded-md font-semibold text-lg"
              asChild
            >
              <a href="https://wa.me/85212345678" target="_blank" rel="noopener noreferrer">
                <i className="ri-whatsapp-line mr-2"></i> {t("whatsappUs")}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
