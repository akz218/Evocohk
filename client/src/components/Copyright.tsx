import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';

const Copyright: React.FC = () => {
  const { language } = useLanguage();
  
  return (
    <p>
      {language === "en" 
        ? "© 2025 EVOCO Digital Transformation Agency. All rights reserved." 
        : "© 2025 EVOCO 數碼轉型顧問. 版權所有."}
    </p>
  );
};

export default Copyright;