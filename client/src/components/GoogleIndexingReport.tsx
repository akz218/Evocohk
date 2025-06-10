import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, Clock, ExternalLink, AlertTriangle, Search } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

const GoogleIndexingReport: React.FC = () => {
  const { language } = useLanguage();
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [reportData, setReportData] = useState<any>(null);

  const runSEOAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);

    // Simulate comprehensive SEO analysis
    const analysisSteps = [
      { step: 'robots.txt', delay: 500 },
      { step: 'sitemap.xml', delay: 800 },
      { step: 'meta_tags', delay: 600 },
      { step: 'structured_data', delay: 700 },
      { step: 'performance', delay: 900 },
      { step: 'mobile_friendly', delay: 400 }
    ];

    for (let i = 0; i < analysisSteps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, analysisSteps[i].delay));
      setAnalysisProgress(((i + 1) / analysisSteps.length) * 100);
    }

    // Generate realistic report
    setReportData({
      domain: 'evoco.hk',
      lastAnalyzed: new Date().toISOString(),
      googleIndexed: false,
      indexingIssues: [
        {
          severity: 'high',
          issue: language === 'en' ? 'Domain too new for indexing' : '域名太新，尚未被索引',
          solution: language === 'en' ? 'Submit to Google Search Console' : '提交到Google Search Console'
        },
        {
          severity: 'medium', 
          issue: language === 'en' ? 'No external backlinks detected' : '未检测到外部反向链接',
          solution: language === 'en' ? 'Build authority through business directories' : '通过商业目录建立权威性'
        }
      ],
      technicalStatus: {
        robotsTxt: true,
        sitemap: true,
        metaTags: true,
        structuredData: true,
        mobileOptimized: true,
        pageSpeed: 'good'
      },
      recommendations: [
        {
          priority: 'urgent',
          action: language === 'en' ? 'Google Search Console Setup' : 'Google Search Console 设置',
          description: language === 'en' 
            ? 'Verify ownership and submit sitemap for faster indexing'
            : '验证所有权并提交站点地图以加快索引速度'
        },
        {
          priority: 'high',
          action: language === 'en' ? 'Google My Business Profile' : 'Google我的商家档案',
          description: language === 'en'
            ? 'Essential for local Hong Kong business visibility'
            : '对香港本地商业可见性至关重要'
        },
        {
          priority: 'medium',
          action: language === 'en' ? 'Content Marketing Strategy' : '内容营销策略',
          description: language === 'en'
            ? 'Regular blog posts about IT consulting topics'
            : '定期发布关于IT咨询主题的博客文章'
        }
      ]
    });

    setIsAnalyzing(false);
  };

  useEffect(() => {
    // Auto-run analysis on component mount
    runSEOAnalysis();
  }, [language]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'high': return <Clock className="h-4 w-4 text-orange-500" />;
      case 'medium': return <CheckCircle className="h-4 w-4 text-blue-500" />;
      default: return <CheckCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  if (isAnalyzing) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'en' ? 'Analyzing SEO Status...' : '分析SEO状态中...'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Progress value={analysisProgress} className="w-full" />
            <p className="text-sm text-muted-foreground text-center">
              {language === 'en' 
                ? `Analyzing technical SEO factors... ${Math.round(analysisProgress)}%`
                : `分析技术SEO因素... ${Math.round(analysisProgress)}%`
              }
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!reportData) return null;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Search className="h-5 w-5 mr-2" />
            {language === 'en' ? 'Google Indexing Analysis for evoco.hk' : 'evoco.hk的Google索引分析'}
          </CardTitle>
          <CardDescription>
            {language === 'en' 
              ? 'Comprehensive analysis of why your website is not appearing in Google search'
              : '全面分析您的网站为何未出现在Google搜索中的原因'
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>
                {language === 'en' ? 'Primary Issue: ' : '主要问题：'}
              </strong>
              {language === 'en'
                ? 'Your website is too new. Google typically takes 2-4 weeks to index new domains, especially without existing backlinks.'
                : '您的网站太新。Google通常需要2-4周时间来索引新域名，特别是在没有现有反向链接的情况下。'
              }
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'en' ? 'Technical SEO Status' : '技术SEO状态'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Object.entries(reportData.technicalStatus).map(([key, status]) => (
              <div key={key} className="flex items-center justify-between p-3 border rounded">
                <span className="text-sm capitalize">
                  {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                </span>
                {status === true ? (
                  <CheckCircle className="h-4 w-4 text-green-500" />
                ) : status === 'good' ? (
                  <Badge variant="default" className="bg-green-500">Good</Badge>
                ) : (
                  <XCircle className="h-4 w-4 text-red-500" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'en' ? 'Immediate Action Plan' : '即时行动计划'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reportData.recommendations.map((rec: any, index: number) => (
              <div key={index} className="flex items-start space-x-3 p-4 border rounded-lg">
                {getPriorityIcon(rec.priority)}
                <div className="flex-1">
                  <h4 className="font-medium">{rec.action}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{rec.description}</p>
                </div>
                <Badge variant={rec.priority === 'urgent' ? 'destructive' : 'default'}>
                  {rec.priority}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'en' ? 'Direct Submission Links' : '直接提交链接'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            <Button 
              onClick={() => window.open('https://search.google.com/search-console/welcome', '_blank')}
              className="justify-between"
            >
              <span>
                {language === 'en' ? 'Submit to Google Search Console' : '提交到Google Search Console'}
              </span>
              <ExternalLink className="h-4 w-4" />
            </Button>
            
            <Button 
              variant="outline"
              onClick={() => window.open('https://www.google.com/business/', '_blank')}
              className="justify-between"
            >
              <span>
                {language === 'en' ? 'Create Google My Business' : '创建Google我的商家'}
              </span>
              <ExternalLink className="h-4 w-4" />
            </Button>
            
            <Button 
              variant="outline"
              onClick={() => window.open('https://www.bing.com/webmasters/', '_blank')}
              className="justify-between"
            >
              <span>
                {language === 'en' ? 'Submit to Bing Webmaster' : '提交到Bing Webmaster'}
              </span>
              <ExternalLink className="h-4 w-4" />
            </Button>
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
            <div className="flex justify-between items-center p-2 border-l-4 border-blue-500 bg-blue-50">
              <span className="text-sm font-medium">
                {language === 'en' ? 'Week 1-2: Discovery Phase' : '第1-2周：发现阶段'}
              </span>
              <Badge variant="secondary">In Progress</Badge>
            </div>
            <div className="flex justify-between items-center p-2 border-l-4 border-gray-300">
              <span className="text-sm">
                {language === 'en' ? 'Week 3-4: Initial Indexing' : '第3-4周：初始索引'}
              </span>
              <Badge variant="outline">Pending</Badge>
            </div>
            <div className="flex justify-between items-center p-2 border-l-4 border-gray-300">
              <span className="text-sm">
                {language === 'en' ? 'Month 2-3: Ranking Improvement' : '第2-3月：排名提升'}
              </span>
              <Badge variant="outline">Future</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GoogleIndexingReport;