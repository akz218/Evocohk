import React from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { motion } from "framer-motion";

const About: React.FC = () => {
  const { t } = useLanguage();

  const achievements = [
    { label: t("yearsExperience") },
    { label: t("projectsCompleted") },
    { label: t("smeFocus") },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 font-poppins">{t("aboutUs")}</h2>
            <p className="text-lg mb-6 font-opensans">
              {t("aboutDesc1")}
            </p>
            <p className="text-lg mb-6 font-opensans">
              {t("aboutDesc2")}
            </p>
            <p className="text-lg mb-8 font-opensans">
              {t("aboutDesc3")}
            </p>
            <div className="flex flex-wrap gap-4">
              {achievements.map((item, index) => (
                <span 
                  key={index} 
                  className="bg-primary-lighter bg-opacity-20 text-primary px-4 py-2 rounded-full font-medium"
                >
                  {item.label}
                </span>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-lg overflow-hidden shadow-xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600" 
              alt="EVOCO Professional Team" 
              className="w-full h-auto"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
