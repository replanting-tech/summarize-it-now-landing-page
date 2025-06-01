
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'id';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Header
    'header.login': 'Login',
    'header.dashboard': 'Dashboard',
    
    // Hero Section
    'hero.badge': '🚀 Freemium Model - Start Free!',
    'hero.title': 'Summarize Content in',
    'hero.titleHighlight': ' Seconds',
    'hero.description': 'Browser extension that transforms YouTube videos and long articles into easy-to-understand summaries. Start free, upgrade when needed.',
    'hero.installExtension': 'Install Extension',
    'hero.startFree': 'Start Free',
    'hero.freeLimit': '✨ 3 free video summaries per day • No credit card required',
    
    // Pricing
    'pricing.title': 'Choose the Right Plan',
    'pricing.subtitle': 'Start free, upgrade anytime without commitment',
    'pricing.free.title': 'Free',
    'pricing.free.subtitle': 'Start exploring basic features',
    'pricing.free.price': '$0',
    'pricing.free.duration': 'Forever',
    'pricing.free.feature1': '3 video summaries per day',
    'pricing.free.feature2': 'Basic summary mode',
    'pricing.free.feature3': '7-day history',
    'pricing.free.feature4': 'Text/PDF summaries',
    'pricing.free.feature5': 'Export to PDF/Notion',
    'pricing.free.feature6': 'AI Chat',
    'pricing.free.button': 'Start Free',
    
    'pricing.premium.title': 'Premium',
    'pricing.premium.subtitle': 'Full access to all advanced features',
    'pricing.premium.badge': '⭐ Most Popular',
    'pricing.premium.price': '$3',
    'pricing.premium.duration': 'per month',
    'pricing.premium.yearlyDiscount': 'Save 25% with yearly plan ($27/year)',
    'pricing.premium.feature1': 'Unlimited summaries',
    'pricing.premium.feature2': 'Video, text, and PDF',
    'pricing.premium.feature3': 'Export to PDF/Notion/Docs',
    'pricing.premium.feature4': 'AI Chat with summaries',
    'pricing.premium.feature5': 'Personalize summary style',
    'pricing.premium.feature6': 'Unlimited history',
    'pricing.premium.feature7': 'Academic/presentation mode',
    'pricing.premium.feature8': 'Priority support',
    'pricing.premium.button': 'Upgrade to Premium',
    'pricing.premium.guarantee': 'Cancel anytime • 30-day guarantee',
    
    // Features
    'features.title': 'Complete Features for Productivity',
    'features.subtitle': 'Everything you need to summarize content efficiently',
    'features.youtube.title': 'YouTube Video Summaries',
    'features.youtube.description': 'Extract key points from YouTube videos in seconds',
    'features.text.title': 'Text & PDF Summaries',
    'features.text.description': 'Process articles, documents, and PDFs for accurate summaries',
    'features.export.title': 'Multi-Format Export',
    'features.export.description': 'Export summaries to PDF, Notion, Google Docs, and other formats',
    'features.chat.title': 'Interactive AI Chat',
    'features.chat.description': 'Ask AI questions about summaries for deeper understanding',
    'features.modes.title': 'Summary Modes',
    'features.modes.description': 'Academic, presentation, bullet point - choose the style you need',
    'features.personalization.title': 'Personalization',
    'features.personalization.description': 'Customize summary style and format to your preferences',
    
    // Why Choose Us
    'why.title': 'Why Choose Summarize It?',
    'why.description': 'We understand how valuable your time is. With cutting-edge AI technology and a flexible freemium model, we provide the best solution to increase productivity in consuming digital content.',
    'why.stat1': '5 Seconds',
    'why.stat1Label': 'Average summary time',
    'why.stat2': '95%',
    'why.stat2Label': 'Content accuracy',
    'why.stat3': 'Free',
    'why.stat3Label': 'Start at no cost',
    
    // CTA
    'cta.title': 'Start Summarizing Content Today',
    'cta.subtitle': 'Join thousands of users who have experienced the benefits of Summarize It',
    'cta.installButton': 'Install Extension',
    'cta.signupButton': 'Sign Up Free Now',
    'cta.bottomText': '✨ Start with 3 free summaries • Upgrade anytime',
    
    // Footer
    'footer.description': 'Browser extension for summarizing video and article content with AI technology. Flexible freemium model for all needs.',
    'footer.product': 'Product',
    'footer.support': 'Support',
    'footer.copyright': '© 2024 Summarize It. All rights reserved.',
    
    // Auth
    'auth.title': 'Sign in to Summarize It',
    'auth.subtitle': 'Enter your email to get a magic link',
    'auth.emailPlaceholder': 'name@email.com',
    'auth.sendButton': 'Send Magic Link',
    'auth.sending': 'Sending...',
    'auth.backHome': '← Back to Home',
    'auth.checkEmail': 'Check Your Email',
    'auth.checkEmailDesc': 'We have sent a magic link to',
    'auth.checkEmailDesc2': 'Click the link to sign in to your dashboard.',
    'auth.backToLogin': 'Back to Login',
    
    // Dashboard
    'dashboard.title': 'Dashboard',
    'dashboard.logout': 'Logout',
    'dashboard.profile.title': 'User Profile',
    'dashboard.profile.subtitle': 'Your account and profile information',
    'dashboard.profile.newUser': 'New User',
    'dashboard.profile.email': 'Email',
    'dashboard.profile.joined': 'Joined',
    'dashboard.subscription.title': 'Subscription Status',
    'dashboard.subscription.premiumDesc': 'Enjoy unlimited premium features',
    'dashboard.subscription.upgradeDesc': 'Upgrade to unlock all features',
    'dashboard.subscription.status': 'Status',
    'dashboard.subscription.expires': 'Expires',
    'dashboard.subscription.manage': 'Manage Subscription',
    'dashboard.subscription.free': 'Free Plan',
    'dashboard.subscription.dailyLimit': '3 video summaries per day',
    'dashboard.subscription.upgradeText': 'Upgrade to Premium:',
    'dashboard.subscription.monthlyPrice': '$3',
    'dashboard.subscription.per': '/month',
    'dashboard.subscription.yearlyDiscount': 'Save 25% with yearly plan',
    'dashboard.subscription.upgradeButton': 'Upgrade to Premium',
    
    'dashboard.usage.title': 'Today\'s Usage',
    'dashboard.usage.unlimitedAccess': 'Enjoy unlimited access',
    'dashboard.usage.dailyLimit': 'Daily limit: 3 video summaries',
    'dashboard.usage.videoSummaries': 'Video Summaries',
    'dashboard.usage.textSummaries': 'Text/PDF Summaries',
    'dashboard.usage.aiChat': 'AI Chat',
    'dashboard.usage.remaining': 'Remaining',
    'dashboard.usage.premium': 'Premium',
    
    'dashboard.features.title': 'Features & Limitations',
    'dashboard.features.subtitle': 'Compare Free and Premium plan features',
    'dashboard.features.freePlan': 'Free Plan',
    'dashboard.features.premiumPlan': 'Premium Plan',
    'dashboard.features.upgradeNow': 'Upgrade Now - $3/month',
    
    // Common
    'common.loading': 'Loading dashboard...',
    'common.noData': 'No data available',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.close': 'Close',
  },
  id: {
    // Header
    'header.login': 'Masuk',
    'header.dashboard': 'Dashboard',
    
    // Hero Section
    'hero.badge': '🚀 Model Freemium - Mulai Gratis!',
    'hero.title': 'Ringkas Konten dalam',
    'hero.titleHighlight': ' Hitungan Detik',
    'hero.description': 'Browser extension yang mengubah video YouTube dan artikel panjang menjadi ringkasan yang mudah dipahami. Mulai gratis, upgrade saat dibutuhkan.',
    'hero.installExtension': 'Install Extension',
    'hero.startFree': 'Mulai Gratis',
    'hero.freeLimit': '✨ 3 ringkasan video gratis per hari • Tanpa kartu kredit',
    
    // Pricing
    'pricing.title': 'Pilih Paket yang Tepat',
    'pricing.subtitle': 'Mulai gratis, upgrade kapan saja tanpa komitmen',
    'pricing.free.title': 'Gratis',
    'pricing.free.subtitle': 'Mulai eksplorasi fitur dasar',
    'pricing.free.price': 'Rp 0',
    'pricing.free.duration': 'Selamanya',
    'pricing.free.feature1': '3 ringkasan video per hari',
    'pricing.free.feature2': 'Mode ringkasan dasar',
    'pricing.free.feature3': 'Riwayat 7 hari',
    'pricing.free.feature4': 'Ringkasan teks/PDF',
    'pricing.free.feature5': 'Ekspor ke PDF/Notion',
    'pricing.free.feature6': 'AI Chat',
    'pricing.free.button': 'Mulai Gratis',
    
    'pricing.premium.title': 'Premium',
    'pricing.premium.subtitle': 'Akses penuh semua fitur canggih',
    'pricing.premium.badge': '⭐ Paling Populer',
    'pricing.premium.price': 'Rp 39.000',
    'pricing.premium.duration': 'per bulan',
    'pricing.premium.yearlyDiscount': 'Hemat 25% dengan paket tahunan (Rp 350.000/tahun)',
    'pricing.premium.feature1': 'Ringkasan tanpa batas',
    'pricing.premium.feature2': 'Video, teks, dan PDF',
    'pricing.premium.feature3': 'Ekspor ke PDF/Notion/Docs',
    'pricing.premium.feature4': 'AI Chat dengan ringkasan',
    'pricing.premium.feature5': 'Personalisasi gaya ringkasan',
    'pricing.premium.feature6': 'Riwayat tanpa batas',
    'pricing.premium.feature7': 'Mode akademik/presentasi',
    'pricing.premium.feature8': 'Priority support',
    'pricing.premium.button': 'Upgrade ke Premium',
    'pricing.premium.guarantee': 'Batalkan kapan saja • Garansi 30 hari',
    
    // Features
    'features.title': 'Fitur Lengkap untuk Produktivitas',
    'features.subtitle': 'Semua yang Anda butuhkan untuk meringkas konten secara efisien',
    'features.youtube.title': 'Ringkasan Video YouTube',
    'features.youtube.description': 'Ekstrak poin penting dari video YouTube dalam hitungan detik',
    'features.text.title': 'Ringkasan Teks & PDF',
    'features.text.description': 'Proses artikel, dokumen, dan PDF untuk ringkasan yang akurat',
    'features.export.title': 'Ekspor Multi-Format',
    'features.export.description': 'Ekspor ringkasan ke PDF, Notion, Google Docs, dan format lainnya',
    'features.chat.title': 'AI Chat Interaktif',
    'features.chat.description': 'Tanya jawab dengan AI tentang ringkasan untuk pemahaman mendalam',
    'features.modes.title': 'Mode Ringkasan',
    'features.modes.description': 'Akademik, presentasi, bullet point - pilih gaya sesuai kebutuhan',
    'features.personalization.title': 'Personalisasi',
    'features.personalization.description': 'Sesuaikan gaya dan format ringkasan dengan preferensi Anda',
    
    // Why Choose Us
    'why.title': 'Mengapa Memilih Summarize It?',
    'why.description': 'Kami memahami betapa berharganya waktu Anda. Dengan teknologi AI terdepan dan model freemium yang fleksibel, kami memberikan solusi terbaik untuk meningkatkan produktivitas dalam mengonsumsi konten digital.',
    'why.stat1': '5 Detik',
    'why.stat1Label': 'Rata-rata waktu ringkasan',
    'why.stat2': '95%',
    'why.stat2Label': 'Akurasi konten',
    'why.stat3': 'Gratis',
    'why.stat3Label': 'Mulai tanpa biaya',
    
    // CTA
    'cta.title': 'Mulai Ringkas Konten Hari Ini',
    'cta.subtitle': 'Bergabunglah dengan ribuan pengguna yang sudah merasakan manfaat Summarize It',
    'cta.installButton': 'Install Extension',
    'cta.signupButton': 'Daftar Gratis Sekarang',
    'cta.bottomText': '✨ Mulai dengan 3 ringkasan gratis • Upgrade kapan saja',
    
    // Footer
    'footer.description': 'Browser extension untuk meringkas konten video dan artikel dengan teknologi AI. Model freemium yang fleksibel untuk semua kebutuhan.',
    'footer.product': 'Produk',
    'footer.support': 'Dukungan',
    'footer.copyright': '© 2024 Summarize It. Semua hak dilindungi.',
    
    // Auth
    'auth.title': 'Masuk ke Summarize It',
    'auth.subtitle': 'Masukkan email Anda untuk mendapatkan magic link',
    'auth.emailPlaceholder': 'nama@email.com',
    'auth.sendButton': 'Kirim Magic Link',
    'auth.sending': 'Mengirim...',
    'auth.backHome': '← Kembali ke Beranda',
    'auth.checkEmail': 'Cek Email Anda',
    'auth.checkEmailDesc': 'Kami telah mengirim magic link ke',
    'auth.checkEmailDesc2': 'Klik link tersebut untuk masuk ke dashboard Anda.',
    'auth.backToLogin': 'Kembali ke Login',
    
    // Dashboard
    'dashboard.title': 'Dashboard',
    'dashboard.logout': 'Logout',
    'dashboard.profile.title': 'Profil Pengguna',
    'dashboard.profile.subtitle': 'Informasi akun dan profil Anda',
    'dashboard.profile.newUser': 'Pengguna Baru',
    'dashboard.profile.email': 'Email',
    'dashboard.profile.joined': 'Bergabung',
    'dashboard.subscription.title': 'Status Langganan',
    'dashboard.subscription.premiumDesc': 'Nikmati fitur premium tanpa batas',
    'dashboard.subscription.upgradeDesc': 'Upgrade untuk membuka semua fitur',
    'dashboard.subscription.status': 'Status',
    'dashboard.subscription.expires': 'Berakhir',
    'dashboard.subscription.manage': 'Kelola Langganan',
    'dashboard.subscription.free': 'Paket Gratis',
    'dashboard.subscription.dailyLimit': '3 ringkasan video per hari',
    'dashboard.subscription.upgradeText': 'Upgrade ke Premium:',
    'dashboard.subscription.monthlyPrice': 'Rp 39.000',
    'dashboard.subscription.per': '/bulan',
    'dashboard.subscription.yearlyDiscount': 'Hemat 25% dengan paket tahunan',
    'dashboard.subscription.upgradeButton': 'Upgrade ke Premium',
    
    'dashboard.usage.title': 'Penggunaan Hari Ini',
    'dashboard.usage.unlimitedAccess': 'Nikmati akses tanpa batas',
    'dashboard.usage.dailyLimit': 'Batas harian: 3 ringkasan video',
    'dashboard.usage.videoSummaries': 'Ringkasan Video',
    'dashboard.usage.textSummaries': 'Ringkasan Teks/PDF',
    'dashboard.usage.aiChat': 'AI Chat',
    'dashboard.usage.remaining': 'Sisa',
    'dashboard.usage.premium': 'Premium',
    
    'dashboard.features.title': 'Fitur & Batasan',
    'dashboard.features.subtitle': 'Bandingkan fitur paket Gratis dan Premium',
    'dashboard.features.freePlan': 'Paket Gratis',
    'dashboard.features.premiumPlan': 'Paket Premium',
    'dashboard.features.upgradeNow': 'Upgrade Sekarang - Rp 39.000/bulan',
    
    // Common
    'common.loading': 'Memuat dashboard...',
    'common.noData': 'Tidak ada data',
    'common.error': 'Error',
    'common.success': 'Berhasil',
    'common.cancel': 'Batal',
    'common.save': 'Simpan',
    'common.close': 'Tutup',
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'id')) {
      setLanguage(savedLanguage);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
