import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/hooks/useLanguage";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star, ArrowRight, Zap, Shield, Users } from "lucide-react";

const Pricing: React.FC = () => {
  const { t } = useLanguage();

  const pricingPlans = [
    {
      name: t("home") === "Home" ? "Starter" : "入門版",
      price: "$99",
      originalPrice: "$149",
      description: t("home") === "Home" ? "Perfect for small businesses getting started" : "適合剛起步的小企業",
      icon: <Users className="w-6 h-6" />,
      features: t("home") === "Home" ? [
        "Basic IT support (business hours)",
        "Email & phone consultation",
        "Remote troubleshooting",
        "Software update assistance",
        "Monthly system health check",
        "Basic security monitoring",
        "Documentation & guides"
      ] : [
        "基礎IT支援（辦公時間）",
        "電郵及電話諮詢",
        "遠程故障排除",
        "軟件更新協助",
        "每月系統健康檢查",
        "基礎安全監控",
        "文檔及指南"
      ],
      popular: false,
      badge: t("home") === "Home" ? "Save $50" : "節省$50"
    },
    {
      name: t("home") === "Home" ? "Professional" : "專業版",
      price: "$299",
      originalPrice: "$399",
      description: t("home") === "Home" ? "Complete IT management for growing businesses" : "成長型企業的完整IT管理",
      icon: <Zap className="w-6 h-6" />,
      features: t("home") === "Home" ? [
        "24/7 monitoring & support",
        "Proactive maintenance",
        "Data backup & recovery",
        "Advanced security management",
        "Performance optimization",
        "Priority support response",
        "Quarterly business review",
        "Staff training sessions",
        "Technology recommendations"
      ] : [
        "24/7監控及支援",
        "主動維護",
        "數據備份及恢復",
        "高級安全管理",
        "性能優化",
        "優先支援響應",
        "季度業務回顧",
        "員工培訓課程",
        "技術建議"
      ],
      popular: true,
      badge: t("home") === "Home" ? "Most Popular" : "最受歡迎"
    },
    {
      name: t("home") === "Home" ? "Enterprise" : "企業版",
      price: "$599",
      originalPrice: "$799",
      description: t("home") === "Home" ? "Full IT department replacement" : "完整IT部門替代方案",
      icon: <Shield className="w-6 h-6" />,
      features: t("home") === "Home" ? [
        "Dedicated account manager",
        "Custom IT strategy development",
        "Enterprise security suite",
        "Compliance management",
        "Advanced threat protection",
        "Disaster recovery planning",
        "Unlimited support requests",
        "On-site visits (2 per month)",
        "Technology roadmap planning",
        "Integration consulting",
        "Staff training programs"
      ] : [
        "專屬客戶經理",
        "定制IT策略開發",
        "企業安全套件",
        "合規管理",
        "高級威脅防護",
        "災難恢復規劃",
        "無限支援請求",
        "現場訪問（每月2次）",
        "技術路線圖規劃",
        "集成諮詢",
        "員工培訓計劃"
      ],
      popular: false,
      badge: t("home") === "Home" ? "Save $200" : "節省$200"
    }
  ];

  const oneTimeServices = [
    {
      title: t("home") === "Home" ? "Website Development" : "網站建設",
      price: "$1,500",
      timeframe: t("home") === "Home" ? "2-4 weeks" : "2-4週",
      description: t("home") === "Home" ? "Professional responsive website with SEO" : "專業響應式網站含SEO優化",
      includes: t("home") === "Home" ? [
        "Custom design & development",
        "Mobile-first responsive design",
        "SEO optimization",
        "Content management system",
        "SSL certificate setup",
        "3 months free maintenance"
      ] : [
        "定制設計及開發",
        "移動優先響應式設計",
        "SEO優化",
        "內容管理系統",
        "SSL證書設置",
        "3個月免費維護"
      ]
    },
    {
      title: t("home") === "Home" ? "Digital Transformation" : "數碼轉型",
      price: "$2,500",
      timeframe: t("home") === "Home" ? "4-6 weeks" : "4-6週",
      description: t("home") === "Home" ? "Complete business digitalization strategy" : "完整業務數碼化策略",
      includes: t("home") === "Home" ? [
        "Business process analysis",
        "Digital roadmap creation",
        "Technology assessment",
        "Implementation planning",
        "Change management support",
        "ROI measurement framework"
      ] : [
        "業務流程分析",
        "數碼路線圖制定",
        "技術評估",
        "實施規劃",
        "變革管理支援",
        "投資回報率測量框架"
      ]
    },
    {
      title: t("home") === "Home" ? "Cloud Migration" : "雲端遷移",
      price: "$3,500",
      timeframe: t("home") === "Home" ? "3-8 weeks" : "3-8週",
      description: t("home") === "Home" ? "Complete cloud infrastructure setup" : "完整雲端基礎設施設置",
      includes: t("home") === "Home" ? [
        "Cloud architecture design",
        "Data migration planning",
        "Security configuration",
        "Performance optimization",
        "Staff training",
        "3 months post-migration support"
      ] : [
        "雲端架構設計",
        "數據遷移規劃",
        "安全配置",
        "性能優化",
        "員工培訓",
        "3個月遷移後支援"
      ]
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
                {t("home") === "Home" ? "Simple, Transparent Pricing" : "簡單透明的定價"}
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                {t("home") === "Home"
                  ? "Choose the perfect IT support plan for your Hong Kong business. No hidden fees, no long-term contracts."
                  : "為您的香港企業選擇完美的IT支援計劃。無隱藏費用，無長期合約。"
                }
              </p>
              <Badge variant="outline" className="text-green-600 border-green-600">
                {t("home") === "Home" ? "Special Launch Pricing - Limited Time" : "特別推出價格 - 限時優惠"}
              </Badge>
            </motion.div>
          </div>
        </section>

        {/* Monthly Plans */}
        <section className="py-16">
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

            <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {pricingPlans.map((plan, index) => (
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
                        {plan.badge}
                      </Badge>
                    )}
                    {!plan.popular && (
                      <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-500">
                        {plan.badge}
                      </Badge>
                    )}
                    <CardHeader className="text-center pb-4">
                      <div className="flex items-center justify-center mb-4">
                        <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                          {plan.icon}
                        </div>
                      </div>
                      <CardTitle className="text-2xl">{plan.name}</CardTitle>
                      <CardDescription className="text-base">{plan.description}</CardDescription>
                      <div className="mt-4">
                        <div className="flex items-center justify-center space-x-2">
                          <span className="text-4xl font-bold text-primary">{plan.price}</span>
                          <div className="flex flex-col">
                            <span className="text-gray-500">
                              {t("home") === "Home" ? "/month" : "/月"}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-center mt-2">
                          <span className="text-sm text-gray-400 line-through mr-2">{plan.originalPrice}</span>
                          <Badge variant="secondary" className="text-xs">
                            {t("home") === "Home" ? "Launch Price" : "推出價"}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3 mb-6">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start">
                            <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button 
                        className={`w-full ${plan.popular ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
                        asChild
                      >
                        <a href="https://wa.me/85259873760" target="_blank" rel="noopener noreferrer">
                          {t("home") === "Home" ? "Start This Plan" : "開始此計劃"}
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

        {/* One-Time Services */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">
                {t("home") === "Home" ? "One-Time Project Services" : "一次性項目服務"}
              </h2>
              <p className="text-gray-600">
                {t("home") === "Home"
                  ? "Transform your business with our specialized project services"
                  : "透過我們的專業項目服務轉型您的業務"
                }
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {oneTimeServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full">
                    <CardHeader className="text-center">
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                      <CardDescription>{service.description}</CardDescription>
                      <div className="mt-4">
                        <span className="text-3xl font-bold text-primary">{service.price}</span>
                        <p className="text-sm text-gray-500 mt-1">{service.timeframe}</p>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-6">
                        <h4 className="font-semibold mb-3">
                          {t("home") === "Home" ? "What's Included:" : "包含內容："}
                        </h4>
                        <ul className="space-y-2">
                          {service.includes.map((item, idx) => (
                            <li key={idx} className="flex items-start">
                              <Check className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                              <span className="text-sm">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Button className="w-full" variant="outline" asChild>
                        <a href="https://wa.me/85259873760" target="_blank" rel="noopener noreferrer">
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

        {/* FAQ Section */}
        <section className="py-16">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">
                {t("home") === "Home" ? "Frequently Asked Questions" : "常見問題"}
              </h2>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {t("home") === "Home" ? "Is there a contract or can I cancel anytime?" : "是否有合約或可以隨時取消？"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    {t("home") === "Home"
                      ? "No long-term contracts required. You can cancel your monthly plan with 30 days notice. We believe in earning your business every month."
                      : "無需長期合約。您可以提前30天通知取消月度計劃。我們相信每個月都要贏得您的信任。"
                    }
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {t("home") === "Home" ? "What if I need services outside my plan?" : "如果我需要計劃外的服務怎麼辦？"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    {t("home") === "Home"
                      ? "Additional services are billed at $150/hour. We'll always get approval before starting any work outside your plan scope."
                      : "額外服務按每小時$150計費。在開始任何計劃範圍外的工作前，我們會先獲得您的批准。"
                    }
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {t("home") === "Home" ? "Do you provide on-site support?" : "您們提供現場支援嗎？"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    {t("home") === "Home"
                      ? "Yes! Enterprise plans include 2 on-site visits per month. Additional visits are available at $200 per visit for all plans."
                      : "是的！企業版計劃包含每月2次現場訪問。所有計劃都可以額外安排現場訪問，每次$200。"
                    }
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-white">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">
              {t("home") === "Home" ? "Ready to Transform Your Business?" : "準備轉型您的業務？"}
            </h2>
            <p className="text-xl mb-8 opacity-90">
              {t("home") === "Home"
                ? "Get started with a free consultation and see how we can help your business thrive"
                : "從免費諮詢開始，看看我們如何幫助您的業務蓬勃發展"
              }
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button size="lg" variant="secondary" asChild>
                <a href="https://wa.me/85259873760" target="_blank" rel="noopener noreferrer">
                  WhatsApp: +852 5987 3760
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary" asChild>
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

export default Pricing;