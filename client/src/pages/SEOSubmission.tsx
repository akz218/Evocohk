import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOSubmissionTool from '@/components/SEOSubmissionTool';
import { useLanguage } from '@/hooks/useLanguage';

const SEOSubmission: React.FC = () => {
  const { language } = useLanguage();
  
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12">
        <SEOSubmissionTool />
      </main>
      <Footer />
    </>
  );
};

export default SEOSubmission;