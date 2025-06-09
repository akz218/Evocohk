// 社交媒体和推广配置
export const socialConfig = {
  // 主要联系方式
  whatsapp: {
    number: "85259873760",
    url: "https://wa.me/85259873760",
    message: "您好，我對EVOCO的IT顧問服務感興趣，希望了解更多詳情。"
  },
  
  // 邮件配置
  email: {
    address: "info@evoco.hk",
    subject: "IT顧問服務查詢"
  },
  
  // 社交媒体链接 (可以后续添加真实账号)
  social: {
    facebook: "https://www.facebook.com/evoco.hk",
    linkedin: "https://www.linkedin.com/company/evoco-hk",
    instagram: "https://www.instagram.com/evoco.hk"
  },
  
  // Google My Business 相关信息
  googleBusiness: {
    placeId: "YOUR_GOOGLE_PLACE_ID", // 需要申请Google My Business后获取
    reviews: "https://g.page/r/YOUR_REVIEW_LINK"
  },
  
  // 推广用的短链接
  shareLinks: {
    // 生成分享到不同平台的链接
    whatsappShare: (text: string = "EVOCO 數碼轉型顧問 - 香港中小企IT顧問服務專家") => 
      `https://wa.me/?text=${encodeURIComponent(`${text} https://evoco.hk`)}`,
    
    facebookShare: () => 
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://evoco.hk')}`,
    
    linkedinShare: () => 
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://evoco.hk')}`,
    
    emailShare: (subject: string = "推薦專業IT顧問服務") => 
      `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent('我想推薦EVOCO數碼轉型顧問的專業IT服務給您：https://evoco.hk')}`
  }
};

// SEO关键词配置
export const seoKeywords = {
  zh: [
    "香港IT顧問",
    "數碼轉型",
    "中小企IT支援",
    "網站建設",
    "雲端服務",
    "自動化工具",
    "IT架構設計",
    "香港科技顧問",
    "企業數碼化",
    "IT解決方案"
  ],
  en: [
    "Hong Kong IT consultant",
    "digital transformation",
    "SME IT support",
    "website development",
    "cloud services",
    "automation tools",
    "IT architecture",
    "Hong Kong technology consultant",
    "business digitalization",
    "IT solutions"
  ]
};

// 本地SEO配置
export const localSEO = {
  businessName: "EVOCO Digital Transformation Agency",
  chineseName: "EVOCO 數碼轉型顧問",
  address: "火炭坳背灣街34-36號豐盛工業中心A座16樓15室",
  englishAddress: "Unit 15, 16/F, Block A, Veristrong Industrial Centre, 34-36 Au Pui Wan Street, Fo Tan, Shatin, N.T. Hong Kong",
  phone: "+852 2890 5890",
  coordinates: {
    lat: 22.396428,
    lng: 114.109497
  },
  serviceArea: "Hong Kong",
  categories: [
    "IT顧問服務",
    "數碼轉型顧問", 
    "網站建設",
    "雲端服務",
    "IT支援"
  ]
};