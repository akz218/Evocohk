import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Building, MapPin, Phone, Mail } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

const HongKongDirectorySubmission: React.FC = () => {
  const { language } = useLanguage();
  const [submissionStatus, setSubmissionStatus] = useState<{[key: string]: boolean}>({});

  const businessInfo = {
    name: "EVOCO Digital Transformation Agency",
    chineseName: "EVOCO 數碼轉型顧問",
    address: "火炭坳背灣街34-36號豐盛工業中心A座16樓15室",
    englishAddress: "Unit 15, 16/F, Block A, Veristrong Industrial Centre, 34-36 Au Pui Wan Street, Fo Tan, Shatin, N.T. Hong Kong",
    phone: "+852 2890 5890",
    whatsapp: "+852 5987 3760",
    email: "info@evoco.hk",
    website: "https://evoco.hk",
    category: language === 'en' ? "IT Consulting Services" : "IT顧問服務",
    description: language === 'en' 
      ? "Professional digital transformation and IT consulting services for Hong Kong small businesses. Specializing in website development, cloud infrastructure, and automation solutions."
      : "為香港中小企業提供專業數碼轉型及IT顧問服務。專精於網站建設、雲端基礎設施及自動化解決方案。"
  };

  const directories = [
    {
      name: "Yellow Pages Hong Kong",
      url: "https://www.yp.com.hk/",
      category: "business",
      priority: "high",
      description: language === 'en' ? "Most popular business directory in Hong Kong" : "香港最受歡迎的商業目錄",
      submitUrl: "https://www.yp.com.hk/en/add-listing"
    },
    {
      name: "HKTDC Business Directory",
      url: "https://www.hktdc.com/",
      category: "trade",
      priority: "high", 
      description: language === 'en' ? "Hong Kong Trade Development Council directory" : "香港貿易發展局目錄",
      submitUrl: "https://www.hktdc.com/en/about-hktdc/contact-us"
    },
    {
      name: "OpenRice Hong Kong",
      url: "https://www.openrice.com/en/hongkong",
      category: "services",
      priority: "medium",
      description: language === 'en' ? "Service reviews and business listings" : "服務評論及商業列表",
      submitUrl: "https://www.openrice.com/en/hongkong/info/add-restaurant"
    },
    {
      name: "Cylex Hong Kong",
      url: "https://www.cylex.hk/",
      category: "business",
      priority: "medium",
      description: language === 'en' ? "Local business directory" : "本地商業目錄",
      submitUrl: "https://www.cylex.hk/add_company.html"
    },
    {
      name: "HotFrog Hong Kong",
      url: "https://www.hotfrog.hk/",
      category: "business", 
      priority: "medium",
      description: language === 'en' ? "International business directory" : "國際商業目錄",
      submitUrl: "https://www.hotfrog.hk/add-your-business"
    },
    {
      name: "Yelp Hong Kong",
      url: "https://www.yelp.com.hk/",
      category: "reviews",
      priority: "medium",
      description: language === 'en' ? "Business reviews and listings" : "商業評論及列表",
      submitUrl: "https://biz.yelp.com/signup"
    }
  ];

  const markAsSubmitted = (directoryName: string) => {
    setSubmissionStatus(prev => ({
      ...prev,
      [directoryName]: true
    }));
  };

  const getPriorityBadge = (priority: string) => {
    const variant = priority === 'high' ? 'destructive' : 'secondary';
    return (
      <Badge variant={variant}>
        {priority === 'high' 
          ? (language === 'en' ? 'High Priority' : '高優先級') 
          : (language === 'en' ? 'Medium Priority' : '中等優先級')
        }
      </Badge>
    );
  };

  const copyBusinessInfo = () => {
    const businessText = `
Business Name: ${businessInfo.name}
Chinese Name: ${businessInfo.chineseName}
Address: ${businessInfo.englishAddress}
Phone: ${businessInfo.phone}
WhatsApp: ${businessInfo.whatsapp}
Email: ${businessInfo.email}
Website: ${businessInfo.website}
Category: ${businessInfo.category}
Description: ${businessInfo.description}
    `.trim();

    navigator.clipboard.writeText(businessText);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Building className="h-5 w-5 mr-2" />
            {language === 'en' ? 'Hong Kong Business Directory Submission' : '香港商業目錄提交'}
          </CardTitle>
          <CardDescription>
            {language === 'en' 
              ? 'Submit your business to local directories to build authority and improve search engine discovery'
              : '將您的業務提交到本地目錄以建立權威性並改善搜索引擎發現'
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="space-y-2">
              <div className="flex items-center text-sm">
                <Building className="h-4 w-4 mr-2" />
                <span className="font-medium">{businessInfo.name}</span>
              </div>
              <div className="flex items-center text-sm">
                <MapPin className="h-4 w-4 mr-2" />
                <span className="text-muted-foreground">{businessInfo.address}</span>
              </div>
              <div className="flex items-center text-sm">
                <Phone className="h-4 w-4 mr-2" />
                <span className="text-muted-foreground">{businessInfo.phone}</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center text-sm">
                <Mail className="h-4 w-4 mr-2" />
                <span className="text-muted-foreground">{businessInfo.email}</span>
              </div>
              <Button 
                onClick={copyBusinessInfo}
                variant="outline" 
                size="sm"
                className="w-full"
              >
                {language === 'en' ? 'Copy Business Info' : '複製商業信息'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {directories.map((directory, index) => (
          <Card key={index} className="relative">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center">
                  {directory.name}
                  <div className="ml-2">
                    {getPriorityBadge(directory.priority)}
                  </div>
                  {submissionStatus[directory.name] && (
                    <Badge variant="default" className="ml-2 bg-green-500">
                      {language === 'en' ? 'Submitted' : '已提交'}
                    </Badge>
                  )}
                </CardTitle>
                <div className="flex space-x-2">
                  <Button
                    onClick={() => markAsSubmitted(directory.name)}
                    disabled={submissionStatus[directory.name]}
                    variant="outline"
                    size="sm"
                  >
                    {language === 'en' ? 'Mark Done' : '標記完成'}
                  </Button>
                  <Button asChild size="sm">
                    <a href={directory.submitUrl} target="_blank" rel="noopener noreferrer">
                      {language === 'en' ? 'Submit' : '提交'}
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
              <CardDescription>
                {directory.description}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'en' ? 'Submission Tips' : '提交提示'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="p-3 border-l-4 border-blue-500 bg-blue-50">
              <p className="font-medium">
                {language === 'en' ? 'Consistency is Key' : '一致性是關鍵'}
              </p>
              <p className="text-muted-foreground mt-1">
                {language === 'en'
                  ? 'Use exactly the same business name, address, and phone number across all directories'
                  : '在所有目錄中使用完全相同的企業名稱、地址和電話號碼'
                }
              </p>
            </div>
            
            <div className="p-3 border-l-4 border-green-500 bg-green-50">
              <p className="font-medium">
                {language === 'en' ? 'Complete Profiles' : '完整檔案'}
              </p>
              <p className="text-muted-foreground mt-1">
                {language === 'en'
                  ? 'Fill out all available fields and upload high-quality photos when possible'
                  : '填寫所有可用字段，並盡可能上傳高質量照片'
                }
              </p>
            </div>

            <div className="p-3 border-l-4 border-orange-500 bg-orange-50">
              <p className="font-medium">
                {language === 'en' ? 'Monitor Reviews' : '監控評論'}
              </p>
              <p className="text-muted-foreground mt-1">
                {language === 'en'
                  ? 'Set up notifications for new reviews and respond professionally to all feedback'
                  : '設置新評論通知，並專業回應所有反饋'
                }
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'en' ? 'Expected Impact' : '預期影響'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div className="p-4 border rounded-lg">
              <div className="text-2xl font-bold text-blue-600">2-4 weeks</div>
              <div className="text-sm text-muted-foreground">
                {language === 'en' ? 'Initial directory indexing' : '初始目錄索引'}
              </div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="text-2xl font-bold text-green-600">1-2 months</div>
              <div className="text-sm text-muted-foreground">
                {language === 'en' ? 'Improved local search ranking' : '本地搜索排名提升'}
              </div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="text-2xl font-bold text-purple-600">3+ months</div>
              <div className="text-sm text-muted-foreground">
                {language === 'en' ? 'Enhanced domain authority' : '增強域名權威性'}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HongKongDirectorySubmission;