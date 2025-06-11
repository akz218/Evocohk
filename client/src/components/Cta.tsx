import React from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const Cta: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-primary-light">
      <div className="container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-poppins">
            {t("readyToUpgrade")}
          </h2>
          <p className="text-white text-lg mb-8 max-w-3xl mx-auto font-opensans">
            {t("ctaSubtitle")}
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button 
              className="bg-white text-primary hover:bg-neutral-light transition-colors px-8 py-3 rounded-md font-semibold text-lg inline-flex items-center justify-center"
              asChild
            >
              <Link href="/pricing">
                <i className="ri-price-tag-line mr-2"></i> {t("home") === "Home" ? "View Pricing" : "查看定價"}
              </Link>
            </Button>
            <Button 
              className="bg-[#25D366] text-white hover:bg-[#128C7E] transition-colors px-8 py-3 rounded-md font-semibold text-lg inline-flex items-center justify-center"
              asChild
            >
              <a href="https://wa.me/85259873760" target="_blank" rel="noopener noreferrer">
                <i className="ri-whatsapp-line mr-2"></i> {t("whatsappUs")}
              </a>
            </Button>
            <Button 
              className="bg-blue-600 text-white hover:bg-blue-700 transition-colors px-8 py-3 rounded-md font-semibold text-lg inline-flex items-center justify-center"
              asChild
            >
              <Link href="/contact">
                <i className="ri-mail-send-line mr-2"></i> {t("getInTouch")}
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Cta;
