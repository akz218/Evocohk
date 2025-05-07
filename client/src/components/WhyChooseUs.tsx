import React from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { motion } from "framer-motion";

const WhyChooseUs: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: "ri-user-star-line",
      title: t("experiencedTeam"),
      description: t("experiencedTeamDesc"),
    },
    {
      icon: "ri-focus-2-line",
      title: t("practicalSolutions"),
      description: t("practicalSolutionsDesc"),
    },
    {
      icon: "ri-hand-coin-line",
      title: t("costEffective"),
      description: t("costEffectiveDesc"),
    },
    {
      icon: "ri-customer-service-2-line",
      title: t("attentiveService"),
      description: t("attentiveServiceDesc"),
    },
    {
      icon: "ri-translate-2",
      title: t("localExperience"),
      description: t("localExperienceDesc"),
    },
    {
      icon: "ri-award-line",
      title: t("reliableTechnology"),
      description: t("reliableTechnologyDesc"),
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-heading">{t("whyChooseUs")}</h2>
          <p className="section-subheading opacity-90">
            {t("whyChooseUsSubtitle")}
          </p>
        </div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              className="feature-card"
              variants={itemVariants}
            >
              <div className="text-primary-lighter text-5xl mb-6">
                <i className={feature.icon}></i>
              </div>
              <h3 className="text-xl font-bold mb-4 font-poppins">{feature.title}</h3>
              <p className="opacity-90 font-opensans">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
