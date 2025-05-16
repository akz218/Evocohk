import React, { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const Hero: React.FC = () => {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // IT/科技主题的背景图片
  const backgrounds = [
    {
      url: "https://images.unsplash.com/photo-1581472723648-909f4851d4ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      alt: "Digital transformation concept with server room"
    },
    {
      url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      alt: "Technology and cloud computing"
    },
    {
      url: "https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      alt: "Digital business solutions"
    }
  ];
  
  // 自动轮播效果
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgrounds.length);
    }, 5000); // 每5秒切换一次幻灯片
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center pt-16 overflow-hidden" 
    >
      {/* 背景图片轮播 */}
      <AnimatePresence>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.0 }}
          className="absolute inset-0"
          style={{
            backgroundImage: `url('${backgrounds[currentSlide].url}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 1
          }}
        />
      </AnimatePresence>
      
      {/* 深色覆盖层带渐变 */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 z-[2]"></div>
      
      {/* 网格效果覆盖层 */}
      <div 
        className="absolute inset-0 z-[3] opacity-20" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h20v20H0V0zm10 10h10v10H10V10zM0 10h10v10H0V10z' fill='%23FFFFFF' fill-opacity='0.2'/%3E%3C/svg%3E")`,
          backgroundSize: "30px 30px"
        }}
      ></div>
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
