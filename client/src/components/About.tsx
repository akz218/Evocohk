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
            
            {/* SEO Help Section */}
            <div className="mt-8 p-6 bg-red-50 border border-red-200 rounded-lg">
              <h3 className="text-xl font-bold text-red-800 mb-3">
                {t("home") === "Home" ? "Google Search Issue?" : "Google搜索问题？"}
              </h3>
              <p className="text-red-700 mb-4">
                {t("home") === "Home" 
                  ? "New websites take 2-4 weeks to appear in Google. This is normal."
                  : "新网站需要2-4周才能出现在Google中，这是正常现象。"}
              </p>
              <div className="space-y-2">
                <a 
                  href="https://search.google.com/search-console/welcome" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 mr-2 mb-2"
                >
                  {t("home") === "Home" ? "Submit to Google" : "提交到Google"}
                </a>
                <a 
                  href="https://www.google.com/business/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mr-2 mb-2"
                >
                  {t("home") === "Home" ? "Google My Business" : "Google我的商家"}
                </a>
                <a 
                  href="https://www.google.com/search?q=site:evoco.hk" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mb-2"
                >
                  {t("home") === "Home" ? "Check Status" : "检查状态"}
                </a>
              </div>
            </div>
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
