import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ExternalLink, Search, AlertTriangle, CheckCircle, Building } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

const SEOToolsSection: React.FC = () => {
  const { language } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);

  const quickActions = [
    {
      title: language === 'en' ? 'Google Search Console' : 'Google Search Console',
      description: language === 'en' ? 'Submit your website for indexing (MOST IMPORTANT)' : '提交您的网站进行索引（最重要）',
      url: 'https://search.google.com/search-console/welcome',
      priority: 'urgent'
    },
    {
      title: language === 'en' ? 'Google My Business' : 'Google我的商家',
      description: language === 'en' ? 'Create local business profile' : '创建本地商业档案',
      url: 'https://www.google.com/business/',
      priority: 'high'
    },
    {
      title: language === 'en' ? 'Check Current Status' : '检查当前状态',
      description: language === 'en' ? 'Search "site:evoco.hk" in Google' : '在Google搜索"site:evoco.hk"',
      url: 'https://www.google.com/search?q=site:evoco.hk',
      priority: 'medium'
    }
  ];

  const directories = [
    {
      name: "Yellow Pages Hong Kong",
      url: "https://www.yp.com.hk/en/add-listing",
      description: language === 'en' ? "Most popular business directory" : "最受欢迎的商业目录"
    },
    {
      name: "HKTDC Business Directory", 
      url: "https://www.hktdc.com/en/about-hktdc/contact-us",
      description: language === 'en' ? "Hong Kong Trade Development Council" : "香港贸易发展局"
    },
    {
      name: "Bing Webmaster Tools",
      url: "https://www.bing.com/webmasters/",
      description: language === 'en' ? "Submit to Microsoft search" : "提交到微软搜索"
    }
  ];

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return <Badge variant="destructive">立即执行</Badge>;
      case 'high':
        return <Badge variant="default" className="bg-orange-500">高优先级</Badge>;
      default:
        return <Badge variant="secondary">中等优先级</Badge>;
    }
  };

  if (!isExpanded) {
    return (
      <section id="seo-help" className="py-16 bg-gray-50">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <Alert className="mb-6">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>
                  {language === 'en' ? 'Website Not Found in Google Search?' : '在Google搜索中找不到网站？'}
                </strong>
                <br />
                {language === 'en'
                  ? 'This is normal for new websites. Google typically takes 2-4 weeks to index new domains.'
                  : '这对新网站来说是正常的。Google通常需要2-4周时间来索引新域名。'
                }
              </AlertDescription>
            </Alert>

            <h2 className="text-3xl font-bold mb-4">
              {language === 'en' ? 'SEO Quick Actions' : 'SEO快速操作'}
            </h2>
            <p className="text-muted-foreground mb-6">
              {language === 'en'
                ? 'Take these immediate steps to help Google discover your website faster'
                : '立即采取这些步骤，帮助Google更快地发现您的网站'
              }
            </p>

            <Button 
              onClick={() => setIsExpanded(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg"
            >
              <Search className="mr-2 h-5 w-5" />
              {language === 'en' ? 'Open SEO Tools' : '打开SEO工具'}
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="seo-help" className="py-16 bg-gray-50">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">
              {language === 'en' ? 'SEO Submission Center' : 'SEO提交中心'}
            </h2>
            <Button 
              onClick={() => setIsExpanded(false)}
              variant="outline"
              className="mb-4"
            >
              {language === 'en' ? 'Minimize' : '最小化'}
            </Button>
          </div>

          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>
                {language === 'en' ? 'Why your website is not in Google:' : '为什么您的网站不在Google中：'}
              </strong>
              <br />
              {language === 'en'
                ? '1. Domain is too new (normal for websites under 1 month)\n2. No external links pointing to your site\n3. Not submitted to Google Search Console'
                : '1. 域名太新（1个月内的网站属正常情况）\n2. 没有指向您网站的外部链接\n3. 未提交到Google Search Console'
              }
            </AlertDescription>
          </Alert>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Search className="h-5 w-5 mr-2" />
                {language === 'en' ? 'Immediate Actions Required' : '需要立即执行的操作'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {quickActions.map((action, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium">{action.title}</h4>
                        {getPriorityBadge(action.priority)}
                      </div>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </div>
                    <Button asChild>
                      <a href={action.url} target="_blank" rel="noopener noreferrer">
                        {language === 'en' ? 'Open' : '打开'}
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building className="h-5 w-5 mr-2" />
                {language === 'en' ? 'Business Directory Submissions' : '商业目录提交'}
              </CardTitle>
              <CardDescription>
                {language === 'en' 
                  ? 'Submit to these directories to build authority and improve discovery'
                  : '提交到这些目录以建立权威性并改善发现性'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {directories.map((directory, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <h4 className="font-medium">{directory.name}</h4>
                      <p className="text-sm text-muted-foreground">{directory.description}</p>
                    </div>
                    <Button variant="outline" asChild>
                      <a href={directory.url} target="_blank" rel="noopener noreferrer">
                        {language === 'en' ? 'Submit' : '提交'}
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                {language === 'en' ? 'Business Information for Submissions' : '提交用的商业信息'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded text-sm">
                <div>
                  <p><strong>Business Name:</strong> EVOCO Digital Transformation Agency</p>
                  <p><strong>Chinese Name:</strong> EVOCO 數碼轉型顧問</p>
                  <p><strong>Website:</strong> https://evoco.hk</p>
                  <p><strong>Email:</strong> info@evoco.hk</p>
                </div>
                <div>
                  <p><strong>Phone:</strong> +852 2890 5890</p>
                  <p><strong>WhatsApp:</strong> +852 5987 3760</p>
                  <p><strong>Category:</strong> {language === 'en' ? 'IT Consulting Services' : 'IT顧問服務'}</p>
                  <p><strong>Address:</strong> 火炭坳背灣街34-36號豐盛工業中心A座16樓15室</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                {language === 'en' ? 'Expected Timeline' : '预期时间表'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 border-l-4 border-blue-500 bg-blue-50">
                  <span className="font-medium">
                    {language === 'en' ? 'Week 1-2: Submit to search engines' : '第1-2周：提交到搜索引擎'}
                  </span>
                  <Badge variant="secondary">Current Phase</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border-l-4 border-yellow-500 bg-yellow-50">
                  <span>
                    {language === 'en' ? 'Week 3-4: Initial Google indexing' : '第3-4周：Google初始索引'}
                  </span>
                  <Badge variant="outline">Next</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border-l-4 border-green-500 bg-green-50">
                  <span>
                    {language === 'en' ? 'Month 2-3: Improved rankings' : '第2-3月：排名改善'}
                  </span>
                  <Badge variant="outline">Future</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SEOToolsSection;