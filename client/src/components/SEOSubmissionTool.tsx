import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import GoogleIndexingReport from './GoogleIndexingReport';
import HongKongDirectorySubmission from './HongKongDirectorySubmission';

const SEOSubmissionTool: React.FC = () => {
  const { language } = useLanguage();
  const [submissions, setSubmissions] = useState<{[key: string]: 'pending' | 'completed' | 'error'}>({});

  const searchEngines = [
    {
      name: 'Google Search Console',
      url: 'https://search.google.com/search-console/',
      description: language === 'en' ? 'Primary search engine for indexing' : '主要搜索引擎索引平台',
      priority: 'high',
      steps: language === 'en' ? [
        'Add property: https://evoco.hk',
        'Verify ownership using HTML file method',
        'Submit sitemap: https://evoco.hk/sitemap.xml',
        'Request indexing for main pages'
      ] : [
        '添加资源：https://evoco.hk',
        '使用HTML文件方法验证所有权',
        '提交站点地图：https://evoco.hk/sitemap.xml',
        '请求为主要页面建立索引'
      ]
    },
    {
      name: 'Bing Webmaster Tools',
      url: 'https://www.bing.com/webmasters/',
      description: language === 'en' ? 'Microsoft search engine platform' : '微软搜索引擎平台',
      priority: 'medium',
      steps: language === 'en' ? [
        'Add site: https://evoco.hk',
        'Verify ownership',
        'Submit sitemap',
        'Configure site settings'
      ] : [
        '添加网站：https://evoco.hk',
        '验证所有权',
        '提交站点地图',
        '配置网站设置'
      ]
    },
    {
      name: 'Google My Business',
      url: 'https://www.google.com/business/',
      description: language === 'en' ? 'Local business listing (most important)' : '本地商业列表（最重要）',
      priority: 'high',
      steps: language === 'en' ? [
        'Create business profile',
        'Add complete business information',
        'Verify location',
        'Upload photos and services'
      ] : [
        '创建商业档案',
        '添加完整的商业信息',
        '验证位置',
        '上传照片和服务信息'
      ]
    },
    {
      name: 'IndexNow',
      url: 'https://www.indexnow.org/',
      description: language === 'en' ? 'Instant indexing protocol' : '即时索引协议',
      priority: 'medium',
      action: () => submitToIndexNow()
    }
  ];

  const submitToIndexNow = async () => {
    setSubmissions(prev => ({ ...prev, 'IndexNow': 'pending' }));
    
    try {
      const response = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          host: 'evoco.hk',
          key: '7f8c9d2e1a3b4c5d6e7f8g9h0i1j2k3l',
          keyLocation: 'https://evoco.hk/indexnow.txt',
          urlList: [
            'https://evoco.hk/',
            'https://evoco.hk/#services',
            'https://evoco.hk/#about',
            'https://evoco.hk/#contact'
          ]
        })
      });

      if (response.ok) {
        setSubmissions(prev => ({ ...prev, 'IndexNow': 'completed' }));
      } else {
        setSubmissions(prev => ({ ...prev, 'IndexNow': 'error' }));
      }
    } catch (error) {
      setSubmissions(prev => ({ ...prev, 'IndexNow': 'error' }));
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'error': return <AlertCircle className="h-4 w-4 text-red-500" />;
      default: return null;
    }
  };

  const getPriorityBadge = (priority: string) => {
    const variant = priority === 'high' ? 'destructive' : 'secondary';
    return (
      <Badge variant={variant} className="ml-2">
        {priority === 'high' ? (language === 'en' ? 'High Priority' : '高优先级') : 
         (language === 'en' ? 'Medium Priority' : '中等优先级')}
      </Badge>
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">
          {language === 'en' ? 'SEO Submission Center' : 'SEO提交中心'}
        </h2>
        <p className="text-muted-foreground">
          {language === 'en' 
            ? 'Submit your website to search engines and directories to improve discoverability'
            : '将您的网站提交到搜索引擎和目录以提高可发现性'
          }
        </p>
      </div>

      <GoogleIndexingReport />

      <HongKongDirectorySubmission />

      <div className="grid gap-4">
        {searchEngines.map((engine, index) => (
          <Card key={index} className="relative">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center">
                  {engine.name}
                  {getPriorityBadge(engine.priority)}
                  {submissions[engine.name] && getStatusIcon(submissions[engine.name])}
                </CardTitle>
                {engine.action ? (
                  <Button
                    onClick={engine.action}
                    disabled={submissions[engine.name] === 'pending'}
                    size="sm"
                  >
                    {language === 'en' ? 'Submit' : '提交'}
                  </Button>
                ) : (
                  <Button asChild size="sm">
                    <a href={engine.url} target="_blank" rel="noopener noreferrer">
                      {language === 'en' ? 'Open' : '打开'}
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                )}
              </div>
              <CardDescription>
                {engine.description}
              </CardDescription>
            </CardHeader>
            
            {engine.steps && (
              <CardContent>
                <div className="space-y-2">
                  <p className="font-medium text-sm">
                    {language === 'en' ? 'Steps to follow:' : '操作步骤：'}
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                    {engine.steps.map((step, stepIndex) => (
                      <li key={stepIndex}>{step}</li>
                    ))}
                  </ol>
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'en' ? 'Additional SEO Resources' : '其他SEO资源'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-2">
                {language === 'en' ? 'Hong Kong Business Directories' : '香港商业目录'}
              </h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>Yellow Pages Hong Kong</li>
                <li>HKTDC Business Directory</li>
                <li>Hong Kong Chamber of Commerce</li>
                <li>OpenRice (for service reviews)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">
                {language === 'en' ? 'Social Media Platforms' : '社交媒体平台'}
              </h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>LinkedIn Company Page</li>
                <li>Facebook Business Page</li>
                <li>Instagram Business Account</li>
                <li>WhatsApp Business</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="text-center p-4 bg-muted rounded-lg">
        <p className="text-sm text-muted-foreground">
          {language === 'en'
            ? 'Note: It typically takes 2-4 weeks for new websites to appear in Google search results. Be patient and focus on creating quality content.'
            : '注意：新网站通常需要2-4周时间才能出现在Google搜索结果中。请耐心等待并专注于创建优质内容。'
          }
        </p>
      </div>
    </div>
  );
};

export default SEOSubmissionTool;