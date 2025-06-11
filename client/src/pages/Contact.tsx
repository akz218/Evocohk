import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Contact from "@/components/Contact";
import { useLanguage } from "@/hooks/useLanguage";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

const ContactPage: React.FC = () => {
  const { t } = useLanguage();

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: t("home") === "Home" ? "Phone" : "電話",
      value: "+852 2890 5890",
      description: t("home") === "Home" ? "Business inquiries" : "商業查詢"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "WhatsApp",
      value: "+852 5987 3760", 
      description: t("home") === "Home" ? "Quick support" : "快速支援"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: t("home") === "Home" ? "Email" : "電郵",
      value: "info@evoco.hk",
      description: t("home") === "Home" ? "General inquiries" : "一般查詢"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: t("home") === "Home" ? "Address" : "地址",
      value: t("home") === "Home" 
        ? "Unit 15, 16/F, Block A, Veristrong Industrial Centre, 34-36 Au Pui Wan Street, Fo Tan, Shatin, N.T. Hong Kong"
        : "火炭坳背灣街34-36號豐盛工業中心A座16樓15室",
      description: t("home") === "Home" ? "Main office" : "總辦事處"
    }
  ];

  const businessHours = [
    {
      day: t("home") === "Home" ? "Monday - Friday" : "星期一至五",
      hours: "9:00 AM - 6:00 PM"
    },
    {
      day: t("home") === "Home" ? "Saturday" : "星期六", 
      hours: "9:00 AM - 1:00 PM"
    },
    {
      day: t("home") === "Home" ? "Sunday & Public Holidays" : "星期日及公眾假期",
      hours: t("home") === "Home" ? "Closed" : "休息"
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
                {t("home") === "Home" ? "Contact Us" : "聯繫我們"}
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {t("home") === "Home"
                  ? "Ready to transform your business? Get in touch with our IT consulting experts today."
                  : "準備轉型您的業務？立即聯繫我們的IT顧問專家。"
                }
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-16">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-3 gap-8 mb-16">
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-bold text-primary mb-8">
                  {t("home") === "Home" ? "Get In Touch" : "取得聯繫"}
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card>
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                              {info.icon}
                            </div>
                            <div>
                              <h3 className="font-semibold text-lg mb-1">{info.title}</h3>
                              <p className="text-primary font-medium mb-1">{info.value}</p>
                              <p className="text-gray-500 text-sm">{info.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Clock className="w-5 h-5 mr-2" />
                      {t("home") === "Home" ? "Business Hours" : "營業時間"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {businessHours.map((schedule, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-gray-600">{schedule.day}</span>
                          <span className="font-medium">{schedule.hours}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-800">
                        {t("home") === "Home"
                          ? "Emergency support available 24/7 for Professional and Enterprise plans"
                          : "專業版和企業版計劃提供24/7緊急支援"
                        }
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div className="max-w-4xl mx-auto">
              <Contact />
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">
                {t("home") === "Home" ? "Find Us" : "找到我們"}
              </h2>
              <p className="text-gray-600">
                {t("home") === "Home" 
                  ? "Located in Fo Tan, easily accessible by MTR and bus"
                  : "位於火炭，港鐵和巴士均可輕鬆到達"
                }
              </p>
            </div>

            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-2">
                      {t("home") === "Home" ? "Interactive map loading..." : "互動地圖載入中..."}
                    </p>
                    <p className="text-sm text-gray-500">
                      火炭坳背灣街34-36號豐盛工業中心A座16樓15室
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="mt-8 text-center">
              <p className="text-gray-600 mb-4">
                {t("home") === "Home"
                  ? "Convenient transportation options:"
                  : "便利的交通選擇："
                }
              </p>
              <div className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                <Card>
                  <CardContent className="p-4 text-center">
                    <h4 className="font-semibold mb-2">
                      {t("home") === "Home" ? "MTR" : "港鐵"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {t("home") === "Home" ? "Fo Tan Station (5 min walk)" : "火炭站（步行5分鐘）"}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <h4 className="font-semibold mb-2">
                      {t("home") === "Home" ? "Bus" : "巴士"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {t("home") === "Home" ? "Multiple routes available" : "多條路線可達"}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <h4 className="font-semibold mb-2">
                      {t("home") === "Home" ? "Parking" : "停車"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {t("home") === "Home" ? "On-site parking available" : "設有現場停車位"}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default ContactPage;