import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useLanguage } from "@/hooks/useLanguage";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Award, Target, Clock, CheckCircle, ArrowRight } from "lucide-react";

const About: React.FC = () => {
  const { t } = useLanguage();

  const stats = [
    {
      number: "18+",
      label: t("home") === "Home" ? "Years Experience" : "年經驗",
      icon: <Clock className="w-6 h-6" />
    },
    {
      number: "200+",
      label: t("home") === "Home" ? "Projects Completed" : "完成項目",
      icon: <CheckCircle className="w-6 h-6" />
    },
    {
      number: "150+",
      label: t("home") === "Home" ? "Happy Clients" : "滿意客戶",
      icon: <Users className="w-6 h-6" />
    },
    {
      number: "99%",
      label: t("home") === "Home" ? "Client Satisfaction" : "客戶滿意度",
      icon: <Award className="w-6 h-6" />
    }
  ];

  const values = [
    {
      title: t("home") === "Home" ? "Client-Focused Approach" : "以客為本",
      description: t("home") === "Home" 
        ? "We prioritize understanding your unique business needs and challenges before proposing solutions."
        : "我們優先了解您獨特的業務需求和挑戰，然後提出解決方案。",
      icon: <Target className="w-8 h-8" />
    },
    {
      title: t("home") === "Home" ? "Transparent Communication" : "透明溝通",
      description: t("home") === "Home"
        ? "Clear, jargon-free explanations and regular updates on project progress and costs."
        : "清晰、無術語的解釋，定期更新項目進度和成本。",
      icon: <Users className="w-8 h-8" />
    },
    {
      title: t("home") === "Home" ? "Proven Results" : "卓越成果",
      description: t("home") === "Home"
        ? "Track record of successful digital transformations that deliver measurable business value."
        : "成功數碼轉型的良好記錄，提供可衡量的商業價值。",
      icon: <Award className="w-8 h-8" />
    }
  ];

  const team = [
    {
      name: "Raymond Wong",
      nameZh: "黃志明",
      position: t("home") === "Home" ? "Founder & Chief Technology Officer" : "創辦人兼首席技術官",
      experience: t("home") === "Home" ? "18+ years" : "18年以上",
      specialties: t("home") === "Home" ? [
        "Digital Transformation Strategy",
        "Cloud Architecture",
        "System Integration",
        "IT Governance"
      ] : [
        "數碼轉型策略",
        "雲端架構",
        "系統集成",
        "IT治理"
      ],
      background: t("home") === "Home"
        ? "Former IT Director at multinational corporations, specialized in helping SMEs leverage technology for competitive advantage."
        : "前跨國公司IT總監，專門幫助中小企業利用技術獲得競爭優勢。"
    }
  ];

  const certifications = [
    "Microsoft Certified Solutions Expert",
    "AWS Certified Solutions Architect", 
    "Cisco Certified Network Professional",
    "ITIL Foundation Certified",
    "Project Management Professional (PMP)"
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                  {t("home") === "Home" ? "About EVOCO" : "關於 EVOCO"}
                </h1>
                <p className="text-xl text-gray-600 mb-6">
                  {t("home") === "Home"
                    ? "Digital Transformation Agency dedicated to empowering Hong Kong small businesses with cutting-edge technology solutions."
                    : "專注於為香港小企業提供尖端技術解決方案的數碼轉型機構。"
                  }
                </p>
                <p className="text-lg text-gray-600 mb-8">
                  {t("home") === "Home"
                    ? "Since 2006, we've been helping businesses navigate the digital landscape, streamline operations, and achieve sustainable growth through strategic technology implementation."
                    : "自2006年以來，我們一直幫助企業駕馭數碼環境，簡化營運，並通過策略性技術實施實現可持續增長。"
                  }
                </p>
                <Button size="lg" asChild>
                  <a href="/services">
                    {t("home") === "Home" ? "Our Services" : "我們的服務"}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </a>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid grid-cols-2 gap-4"
              >
                {stats.map((stat, index) => (
                  <Card key={index} className="text-center">
                    <CardContent className="pt-6">
                      <div className="flex justify-center mb-3">
                        <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                          {stat.icon}
                        </div>
                      </div>
                      <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="py-16">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">
                {t("home") === "Home" ? "Our Mission & Values" : "我們的使命與價值"}
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                {t("home") === "Home"
                  ? "We believe that every small business deserves access to enterprise-level technology solutions, delivered with personal attention and care."
                  : "我們相信每個小企業都應該獲得企業級技術解決方案，並以個人關注和關懷提供服務。"
                }
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full text-center">
                    <CardHeader>
                      <div className="flex justify-center mb-4">
                        <div className="p-4 rounded-full bg-blue-100 text-blue-600">
                          {value.icon}
                        </div>
                      </div>
                      <CardTitle className="text-xl">{value.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">
                {t("home") === "Home" ? "Meet Our Team" : "認識我們的團隊"}
              </h2>
              <p className="text-gray-600">
                {t("home") === "Home"
                  ? "Experienced professionals dedicated to your success"
                  : "致力於您成功的經驗豐富專業人士"
                }
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <Card className="mb-8">
                    <CardContent className="p-8">
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center md:text-left">
                          <h3 className="text-2xl font-bold text-primary mb-2">
                            {t("home") === "Home" ? member.name : member.nameZh}
                          </h3>
                          <p className="text-gray-600 mb-2">{member.position}</p>
                          <Badge variant="outline" className="mb-4">
                            {member.experience} {t("home") === "Home" ? "experience" : "經驗"}
                          </Badge>
                          <p className="text-gray-600 text-sm">{member.background}</p>
                        </div>
                        
                        <div className="md:col-span-2">
                          <h4 className="font-semibold mb-3">
                            {t("home") === "Home" ? "Specialties:" : "專業領域："}
                          </h4>
                          <div className="grid md:grid-cols-2 gap-2">
                            {member.specialties.map((specialty, idx) => (
                              <div key={idx} className="flex items-center">
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                <span className="text-sm">{specialty}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="py-16">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">
                {t("home") === "Home" ? "Professional Certifications" : "專業認證"}
              </h2>
              <p className="text-gray-600">
                {t("home") === "Home"
                  ? "Industry-recognized qualifications ensuring the highest standards"
                  : "行業認可的資格確保最高標準"
                }
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <Card>
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-2 gap-4">
                    {certifications.map((cert, index) => (
                      <div key={index} className="flex items-center">
                        <Award className="w-5 h-5 text-blue-600 mr-3" />
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">
                {t("home") === "Home" ? "Why Choose EVOCO?" : "為什麼選擇 EVOCO？"}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-primary mb-2">Local</div>
                  <p className="text-sm text-gray-600">
                    {t("home") === "Home" ? "Hong Kong-based with deep understanding of local business needs" : "總部位於香港，深度了解本地商業需求"}
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-primary mb-2">Personal</div>
                  <p className="text-sm text-gray-600">
                    {t("home") === "Home" ? "Direct access to senior consultants, not junior staff" : "直接接觸資深顧問，非初級員工"}
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-primary mb-2">Proven</div>
                  <p className="text-sm text-gray-600">
                    {t("home") === "Home" ? "18+ years track record of successful implementations" : "18年以上成功實施的良好記錄"}
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-primary mb-2">Practical</div>
                  <p className="text-sm text-gray-600">
                    {t("home") === "Home" ? "Solutions designed for real-world business challenges" : "為現實商業挑戰設計的解決方案"}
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
              {t("home") === "Home" ? "Ready to Work Together?" : "準備合作了嗎？"}
            </h2>
            <p className="text-xl mb-8 opacity-90">
              {t("home") === "Home"
                ? "Let's discuss how we can help transform your business with the right technology solutions"
                : "讓我們討論如何通過正確的技術解決方案幫助轉型您的業務"
              }
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button size="lg" variant="secondary" asChild>
                <a href="/pricing">
                  {t("home") === "Home" ? "View Pricing" : "查看定價"}
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-primary" asChild>
                <a href="https://wa.me/85259873760" target="_blank" rel="noopener noreferrer">
                  {t("home") === "Home" ? "Contact Us" : "聯繫我們"}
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

export default About;