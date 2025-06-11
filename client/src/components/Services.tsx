import React from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";

const Services: React.FC = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: "ri-bar-chart-grouped-line",
      title: t("digitalTransformation"),
      description: t("digitalTransformationDesc"),
    },
    {
      icon: "ri-code-box-line",
      title: t("websiteBranding"),
      description: t("websiteBrandingDesc"),
    },
    {
      icon: "ri-robot-line",
      title: t("automationTools"),
      description: t("automationToolsDesc"),
    },
    {
      icon: "ri-cloud-line",
      title: t("cloudEnvironment"),
      description: t("cloudEnvironmentDesc"),
    },
    {
      icon: "ri-server-line",
      title: t("itSupport"),
      description: t("itSupportDesc"),
    },
    {
      icon: "ri-shield-check-line",
      title: t("securityCompliance"),
      description: t("securityComplianceDesc"),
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

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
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
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-heading text-primary">{t("ourServices")}</h2>
          <p className="section-subheading text-neutral-dark">
            {t("servicesSubtitle")}
          </p>
        </div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={cardVariants}>
              <Card className="service-card h-full">
                <CardContent className="p-0">
                  <div className="text-primary-light text-4xl mb-6 mt-6">
                    <i className={service.icon}></i>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-4 font-poppins">{service.title}</h3>
                  <p className="text-neutral-dark mb-6 font-opensans">{service.description}</p>
                  <Link href="/services" className="text-primary-light hover:text-primary inline-flex items-center font-medium">
                    {t("learnMore")} <i className="ri-arrow-right-line ml-1"></i>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
        
        {/* CTA Section */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Button
            size="lg"
            className="bg-primary text-white hover:bg-primary/90 transition-colors px-8 py-4 rounded-md font-semibold text-lg"
            asChild
          >
            <Link href="/services">
              {t("home") === "Home" ? "View All Services" : "查看所有服務"}
              <i className="ri-arrow-right-line ml-2"></i>
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
