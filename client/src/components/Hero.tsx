import React, { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

const Hero: React.FC = () => {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // IT/科技主题的背景图片
  const backgrounds = [
    {
      url: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      alt: "Digital business workspace with laptop and analytics"
    },
    {
      url: "https://images.unsplash.com/photo-1562408590-e32931084e23?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      alt: "Server room and network infrastructure"
    },
    {
      url: "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      alt: "Digital transformation and modern technology"
    },
    {
      url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      alt: "Modern coding and software development"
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
      
      {/* 浮动科技元素 - 代码和数字 */}
      <div className="absolute inset-0 z-[4] overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[10%] text-white opacity-10 text-8xl font-mono">
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 0.1 }}
            transition={{ duration: 2, delay: 0.5 }}
          >
            01001
          </motion.div>
        </div>
        
        <div className="absolute bottom-[30%] left-[15%] text-white opacity-10 text-7xl font-mono">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 0.1 }}
            transition={{ duration: 2, delay: 1 }}
          >
            function()
          </motion.div>
        </div>
        
        <div className="absolute top-[40%] left-[25%] text-white opacity-5 text-6xl">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.05 }}
            transition={{ duration: 2, delay: 1.5 }}
          >
            &lt;/&gt;
          </motion.div>
        </div>
      </div>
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
              <Link href="/services">
                <i className="ri-settings-3-line mr-2"></i> {t("ourServices")}
              </Link>
            </Button>
            <Button
              className="flex items-center justify-center bg-blue-600 text-white hover:bg-blue-700 transition-colors px-8 py-6 rounded-md font-semibold text-lg"
              asChild
            >
              <Link href="/pricing">
                <i className="ri-price-tag-line mr-2"></i> {t("home") === "Home" ? "View Pricing" : "查看定價"}
              </Link>
            </Button>
            <Button
              className="flex items-center justify-center bg-[#25D366] text-white hover:bg-[#128C7E] transition-colors px-8 py-6 rounded-md font-semibold text-lg"
              asChild
            >
              <a href="https://wa.me/85259873760" target="_blank" rel="noopener noreferrer">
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
