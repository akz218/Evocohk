import React, { useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { motion } from "framer-motion";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const Contact: React.FC = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactFormSchema = z.object({
    name: z.string().min(2, {
      message: language === "en" 
        ? "Name must be at least 2 characters." 
        : "姓名必須至少 2 個字符。"
    }),
    company: z.string().min(1, {
      message: language === "en" 
        ? "Company name is required." 
        : "需要填寫公司名稱。"
    }),
    email: z.string().email({
      message: language === "en" 
        ? "Please enter a valid email address." 
        : "請輸入有效的電郵地址。"
    }),
    phone: z.string().optional(),
    service: z.string().min(1, {
      message: language === "en" 
        ? "Please select a service." 
        : "請選擇服務。"
    }),
    message: z.string().optional(),
  });

  type ContactFormValues = z.infer<typeof contactFormSchema>;

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setIsSubmitting(true);
    
    try {
      await apiRequest('POST', '/api/contact', values);
      
      // 获取服务名称的本地化显示
      const getServiceLabel = (serviceValue: string) => {
        const service = serviceOptions.find(opt => opt.value === serviceValue);
        return service ? service.label : serviceValue;
      };
      
      toast({
        title: language === "en" ? "Form Submitted Successfully!" : "表單提交成功！",
        description: language === "en" 
          ? `Thank you ${values.name}! Your inquiry about "${getServiceLabel(values.service)}" has been received. We'll contact you via ${values.email} soon.` 
          : `感謝 ${values.name}！您關於"${getServiceLabel(values.service)}"的諮詢已收到。我們會通過 ${values.email} 盡快與您聯繫。`,
        duration: 6000, // 显示时间更长，让用户有足够时间阅读
      });
      
      form.reset();
    } catch (error) {
      console.error("Error submitting form:", error);
      
      toast({
        variant: "destructive",
        title: language === "en" ? "Error" : "錯誤",
        description: language === "en" 
          ? "There was a problem submitting your inquiry. Please try again." 
          : "提交您的查詢時出現問題。請再試一次。",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const serviceOptions = [
    { value: "digital-transformation", label: t("digitalTransformation") },
    { value: "website-branding", label: t("websiteBranding") },
    { value: "automation", label: t("automationTools") },
    { value: "cloud", label: t("cloudEnvironment") },
    { value: "it-support", label: t("itSupport") },
    { value: "security", label: t("securityCompliance") },
    { value: "other", label: language === "en" ? "Other Services" : "其他服務" },
  ];

  const contactInfo = [
    { 
      icon: "ri-map-pin-2-line",
      title: t("officeAddress"),
      content: t("officeAddressValue"),
      isLink: false 
    },
    { 
      icon: "ri-mail-line",
      title: t("emailLabel"),
      content: t("emailValue"),
      isLink: true,
      href: `mailto:${t("emailValue")}`
    },
    { 
      icon: "ri-phone-line",
      title: t("phoneLabel"),
      content: t("phoneValue"),
      isLink: true,
      href: `tel:${t("phoneValue").replace(/\s+/g, '')}`
    },
    { 
      icon: "ri-whatsapp-line",
      title: "WhatsApp",
      content: "+852 5987 3760",
      isLink: true,
      href: "https://wa.me/85259873760"
    },
  ];

  const businessHours = [
    { day: t("mondayToFriday"), hours: "9:00am - 6:00pm" },
    { day: t("saturday"), hours: "9:00am - 1:00pm" },
    { day: t("sunday"), hours: t("closed") },
  ];

  return (
    <section id="contact" className="py-20 bg-neutral-light">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-heading text-primary">{t("contactUs")}</h2>
          <p className="section-subheading text-neutral-dark">
            {t("contactSubtitle")}
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-white rounded-lg shadow-md overflow-hidden">
              <CardContent className="p-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-medium">
                            {t("name")} <span className="text-red-500">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input className="input-field" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-medium">
                            {t("companyName")} <span className="text-red-500">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input className="input-field" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-medium">
                            {t("email")} <span className="text-red-500">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input className="input-field" type="email" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-medium">{t("phone")}</FormLabel>
                          <FormControl>
                            <Input className="input-field" type="tel" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="service"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-medium">
                            {t("serviceNeeded")} <span className="text-red-500">*</span>
                          </FormLabel>
                          <Select 
                            onValueChange={field.onChange} 
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className="input-field">
                                <SelectValue placeholder={t("selectService")} />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {serviceOptions.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-medium">{t("detailedRequirements")}</FormLabel>
                          <FormControl>
                            <Textarea 
                              className="input-field min-h-[120px]" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button
                      type="submit"
                      className="w-full bg-primary text-white py-6 rounded-md hover:bg-primary-light transition-colors font-semibold text-lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center">
                          <i className="ri-loader-4-line animate-spin mr-2"></i>
                          {language === "en" ? "Submitting..." : "提交中..."}
                        </span>
                      ) : (
                        t("submit")
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
          
          <div className="flex flex-col justify-center gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="bg-white rounded-lg shadow-md">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-primary mb-6 font-poppins">{t("directContact")}</h3>
                  
                  <div className="space-y-6">
                    {contactInfo.map((item, index) => (
                      <div key={index} className="flex items-start">
                        <div className="text-primary-light text-xl mt-1 mr-4">
                          <i className={item.icon}></i>
                        </div>
                        <div>
                          <h4 className="font-semibold text-lg mb-1">{item.title}</h4>
                          {item.isLink && item.href ? (
                            <a 
                              href={item.href} 
                              className="text-primary-light hover:text-primary transition-colors"
                              target={item.href.startsWith("https") ? "_blank" : undefined}
                              rel={item.href.startsWith("https") ? "noopener noreferrer" : undefined}
                            >
                              {item.content}
                            </a>
                          ) : (
                            <p className="text-neutral-dark">{item.content}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="bg-white rounded-lg shadow-md">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-primary mb-6 font-poppins">{t("businessHours")}</h3>
                  <div className="space-y-3">
                    {businessHours.map((item, index) => (
                      <div key={index} className="flex justify-between">
                        <span className="font-medium">{item.day}</span>
                        <span>{item.hours}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
