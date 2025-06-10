import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, ExternalLink, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

const IndexingChecker: React.FC = () => {
  const { language } = useLanguage();
  const [checkingStatus, setCheckingStatus] = useState<'idle' | 'checking' | 'completed'>('idle');
  const [results, setResults] = useState<{
    googleIndexed: boolean;
    bingIndexed: boolean;
    sitemapExists: boolean;
    robotsExists: boolean;
  } | null>(null);

  const checkIndexingStatus = async () => {
    setCheckingStatus('checking');
    
    // Simulate checking various aspects
    try {
      // Check if sitemap exists
      const sitemapResponse = await fetch('/sitemap.xml');
      const sitemapExists = sitemapResponse.ok;
      
      // Check if robots.txt exists
      const robotsResponse = await fetch('/robots.txt');
      const robotsExists = robotsResponse.ok;
      
      setResults({
        googleIndexed: false, // Would need actual Google Search API to check
        bingIndexed: false,   // Would need actual Bing API to check
        sitemapExists,
        robotsExists
      });
      
      setCheckingStatus('completed');
    } catch (error) {
      setCheckingStatus('completed');
      setResults({
        googleIndexed: false,
        bingIndexed: false,
        sitemapExists: false,
        robotsExists: false
      });
    }
  };

  const quickActions = [
    {
      title: language === 'en' ? 'Check Google Indexing' : '检查Google索引',
      description: language === 'en' ? 'Search "site:evoco.hk" in Google' : '在Google搜索"site:evoco.hk"',
      action: () => window.open('https://www.google.com/search?q=site:evoco.hk', '_blank')
    },
    {
      title: language === 'en' ? 'Submit to Google Search Console' : '提交到Google Search Console',
      description: language === 'en' ? 'Add your website to Google Search Console' : '将您的网站添加到Google Search Console',
      action: () => window.open('https://search.google.com/search-console/', '_blank')
    },
    {
      title: language === 'en' ? 'Check Page Speed' : '检查页面速度',
      description: language === 'en' ? 'Test website performance' : '测试网站性能',
      action: () => window.open('https://pagespeed.web.dev/?url=https://evoco.hk', '_blank')
    },
    {
      title: language === 'en' ? 'Create Google My Business' : '创建Google我的商家',
      description: language === 'en' ? 'Essential for local SEO' : '本地SEO必备',
      action: () => window.open('https://www.google.com/business/', '_blank')
    }
  ];

  const getStatusBadge = (status: boolean, label: string) => {
    return (
      <div className="flex items-center justify-between p-2 border rounded">
        <span className="text-sm">{label}</span>
        {status ? (
          <Badge variant="default" className="bg-green-500">
            <CheckCircle className="h-3 w-3 mr-1" />
            OK
          </Badge>
        ) : (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            {language === 'en' ? 'Not Found' : '未找到'}
          </Badge>
        )}
      </div>
    );
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Search className="h-5 w-5 mr-2" />
            {language === 'en' ? 'Website Indexing Status' : '网站索引状态'}
          </CardTitle>
          <CardDescription>
            {language === 'en' 
              ? 'Check if your website is properly indexed by search engines'
              : '检查您的网站是否被搜索引擎正确索引'
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input 
              value="https://evoco.hk" 
              readOnly 
              className="flex-1"
            />
            <Button 
              onClick={checkIndexingStatus}
              disabled={checkingStatus === 'checking'}
            >
              {checkingStatus === 'checking' 
                ? (language === 'en' ? 'Checking...' : '检查中...') 
                : (language === 'en' ? 'Check Status' : '检查状态')
              }
            </Button>
          </div>

          {results && (
            <div className="space-y-2">
              <h4 className="font-medium">
                {language === 'en' ? 'Technical Status:' : '技术状态：'}
              </h4>
              {getStatusBadge(results.sitemapExists, 'Sitemap.xml')}
              {getStatusBadge(results.robotsExists, 'Robots.txt')}
              
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <div className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-medium text-blue-800">
                      {language === 'en' ? 'Important Note:' : '重要提醒：'}
                    </p>
                    <p className="text-blue-700 mt-1">
                      {language === 'en'
                        ? 'New websites typically take 2-4 weeks to appear in Google search results. Focus on submitting to Google Search Console and creating quality content.'
                        : '新网站通常需要2-4周时间才能出现在Google搜索结果中。请专注于提交到Google Search Console并创建优质内容。'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'en' ? 'Quick Actions' : '快速操作'}
          </CardTitle>
          <CardDescription>
            {language === 'en' 
              ? 'Essential steps to improve your search engine visibility'
              : '提高搜索引擎可见性的必要步骤'
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className="justify-between h-auto p-4"
                onClick={action.action}
              >
                <div className="text-left">
                  <div className="font-medium">{action.title}</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {action.description}
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 ml-2 flex-shrink-0" />
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'en' ? 'Next Steps' : '下一步行动'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal list-inside space-y-2 text-sm">
            <li>
              {language === 'en'
                ? 'Submit your website to Google Search Console immediately'
                : '立即将您的网站提交到Google Search Console'
              }
            </li>
            <li>
              {language === 'en'
                ? 'Create a Google My Business profile for local visibility'
                : '创建Google我的商家档案以提高本地可见性'
              }
            </li>
            <li>
              {language === 'en'
                ? 'Build quality backlinks from reputable Hong Kong business directories'
                : '从信誉良好的香港商业目录建立优质反向链接'
              }
            </li>
            <li>
              {language === 'en'
                ? 'Regularly update your website with fresh, relevant content'
                : '定期用新鲜、相关的内容更新您的网站'
              }
            </li>
            <li>
              {language === 'en'
                ? 'Monitor your progress using Google Analytics and Search Console'
                : '使用Google Analytics和Search Console监控您的进展'
              }
            </li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
};

export default IndexingChecker;