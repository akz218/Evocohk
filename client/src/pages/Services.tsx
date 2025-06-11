import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/hooks/useLanguage";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star, ArrowRight } from "lucide-react";

const Services: React.FC = () => {
  const { t } = useLanguage();

  const services = [
    {
      id: "digital-transformation",
      title: t("home") === "Home" ? "Digital Transformation Consulting" : "數碼轉型顧問",
      description: t("home") === "Home" 
        ? "Complete digital strategy development and implementation for small businesses"
        : "為小企業制定和實施完整的數碼策略",
      features: t("home") === "Home" ? [
        "Business process analysis",
        "Digital roadmap planning", 
        "Technology assessment",
        "Change management support",
        "ROI measurement & reporting"
      ] : [
        "業務流程分析",
        "數碼路線圖規劃",
        "技術評估",
        "變革管理支援",
        "投資回報率測量及報告"
      ],
      price: "$2,500",
      duration: t("home") === "Home" ? "One-time project" : "一次性項目",
      popular: false
    },
    {
      id: "website-development",
      title: t("home") === "Home" ? "Professional Website Development" : "專業網站建設",
      description: t("home") === "Home"
        ? "Custom website design and development with SEO optimization"
        : "定制網站設計開發，包含SEO優化",
      features: t("home") === "Home" ? [
        "Responsive design (mobile-first)",
        "SEO optimization",
        "Content management system",
        "SSL certificate & security",
        "3 months free maintenance"
      ] : [
        "響應式設計（移動優先）",
        "SEO優化",
        "內容管理系統",
        "SSL證書及安全防護",
        "3個月免費維護"
      ],
      price: "$1,500",
      duration: t("home") === "Home" ? "2-4 weeks delivery" : "2-4週交付",
      popular: true
    },
    {
      id: "it-support",
      title: t("home") === "Home" ? "IT Support & Maintenance" : "IT支援及維護",
      description: t("home") === "Home"
        ? "Ongoing IT support and system maintenance for your business"
        : "為您的業務提供持續的IT支援和系統維護",
      features: t("home") === "Home" ? [
        "24/7 remote support",
        "System monitoring",
        "Software updates",
        "Backup management",
        "Security monitoring"
      ] : [
        "24/7遠程支援",
        "系統監控",
        "軟件更新",
        "備份管理",
        "安全監控"
      ],
      price: "$99",
      duration: t("home") === "Home" ? "per month" : "每月",
      popular: false
    },
    {
      id: "cloud-setup",
      title: t("home") === "Home" ? "Cloud Infrastructure Setup" : "雲端基礎設施設置",
      description: t("home") === "Home"
        ? "Professional cloud setup and migration services"
        : "專業雲端設置和遷移服務",
      features: t("home") === "Home" ? [
        "Cloud architecture design",
        "Data migration",
        "Security configuration",
        "Performance optimization",
        "Staff training included"
      ] : [
        "雲端架構設計",
        "數據遷移",
        "安全配置",
        "性能優化",
        "包含員工培訓"
      ],
      price: "$3,500",
      duration: t("home") === "Home" ? "3-6 weeks setup" : "3-6週設置",
      popular: false
    }
  ];

  const monthlyPlans = [
    {
      name: t("home") === "Home" ? "Basic Support" : "基礎支援",
      price: "$99",
      description: t("home") === "Home" ? "Essential IT support for small businesses" : "小企業必備IT支援",
      features: t("home") === "Home" ? [
        "Email & phone support (business hours)",
        "Remote troubleshooting",
        "Software updates",
        "Basic security monitoring",
        "Monthly system check"
      ] : [
        "電郵及電話支援（辦公時間）",
        "遠程故障排除",
        "軟件更新",
        "基礎安全監控",
        "每月系統檢查"
      ],
      popular: false
    },
    {
      name: t("home") === "Home" ? "Professional" : "專業版",
      price: "$299",
      description: t("home") === "Home" ? "Comprehensive IT management solution" : "全面IT管理解決方案",
      features: t("home") === "Home" ? [
        "24/7 monitoring & support",
        "Proactive maintenance",
        "Data backup & recovery",
        "Security management",
        "Performance optimization",
        "Quarterly business review"
      ] : [
        "24/7監控及支援",
        "主動維護",
        "數據備份及恢復",
        "安全管理",
        "性能優化",
        "季度業務回顧"
      ],
      popular: true
    },
    {
      name: t("home") === "Home" ? "Enterprise" : "企業版",
      price: "$599",
      description: t("home") === "Home" ? "Full-service IT department replacement" : "全方位IT部門替代方案",
      features: t("home") === "Home" ? [
        "Dedicated account manager",
        "Custom IT strategy",
        "Advanced security suite",
        "Compliance management",
        "Staff training programs",
        "Technology roadmap planning"
      ] : [
        "專屬客戶經理",
        "定制IT策略",
        "高級安全套件",
        "合規管理",
        "員工培訓計劃",
        "技術路線圖規劃"
      ],
      popular: false
    }
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
          <div className="container mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                {t("home") === "Home" ? "Our Services" : "我們的服務"}
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {t("home") === "Home"
                  ? "Professional IT consulting and digital transformation services tailored for Hong Kong small businesses"
                  : "為香港小企業量身定制的專業IT顧問和數碼轉型服務"
                }
              </p>
            </motion.div>
          </div>
        </section>

        {/* Project-Based Services */}
        <section className="py-16">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">
                {t("home") === "Home" ? "Project-Based Services" : "項目制服務"}
              </h2>
              <p className="text-gray-600">
                {t("home") === "Home" 
                  ? "One-time projects to transform your business"
                  : "一次性項目助您企業轉型"
                }
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`h-full relative ${service.popular ? 'ring-2 ring-blue-500' : ''}`}>
                    {service.popular && (
                      <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500">
                        <Star className="w-3 h-3 mr-1" />
                        {t("home") === "Home" ? "Most Popular" : "最受歡迎"}
                      </Badge>
                    )}
                    <CardHeader>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                      <CardDescription>{service.description}</CardDescription>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-3xl font-bold text-primary">{service.price}</span>
                        <span className="text-gray-500">{service.duration}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3 mb-6">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start">
                            <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button className="w-full" asChild>
                        <a href="#contact">
                          {t("home") === "Home" ? "Get Quote" : "獲取報價"}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Monthly Subscription Plans */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">
                {t("home") === "Home" ? "Monthly IT Support Plans" : "每月IT支援計劃"}
              </h2>
              <p className="text-gray-600">
                {t("home") === "Home"
                  ? "Ongoing support to keep your business running smoothly"
                  : "持續支援確保您的業務順暢運行"
                }
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {monthlyPlans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`h-full relative ${plan.popular ? 'ring-2 ring-blue-500 scale-105' : ''}`}>
                    {plan.popular && (
                      <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500">
                        <Star className="w-3 h-3 mr-1" />
                        {t("home") === "Home" ? "Recommended" : "推薦"}
                      </Badge>
                    )}
                    <CardHeader className="text-center">
                      <CardTitle className="text-2xl">{plan.name}</CardTitle>
                      <CardDescription>{plan.description}</CardDescription>
                      <div className="mt-4">
                        <span className="text-4xl font-bold text-primary">{plan.price}</span>
                        <span className="text-gray-500 ml-2">
                          {t("home") === "Home" ? "/month" : "/月"}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3 mb-6">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start">
                            <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button 
                        className={`w-full ${plan.popular ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
                        asChild
                      >
                        <a href="#contact">
                          {t("home") === "Home" ? "Start Plan" : "開始計劃"}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-bold text-primary mb-6">
              {t("home") === "Home" ? "Ready to Get Started?" : "準備開始了嗎？"}
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              {t("home") === "Home"
                ? "Contact us today for a free consultation and custom quote"
                : "立即聯繫我們獲取免費諮詢和定制報價"
              }
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button size="lg" asChild>
                <a href="https://wa.me/85259873760" target="_blank" rel="noopener noreferrer">
                  WhatsApp: +852 5987 3760
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="mailto:info@evoco.hk">
                  Email: info@evoco.hk
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Services;