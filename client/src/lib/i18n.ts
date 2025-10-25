import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ar: {
    translation: {
      // Navigation
      "nav.home": "الرئيسية",
      "nav.marketplace": "سوق الخدمات",
      "nav.dashboard": "لوحة التحكم",
      "nav.messages": "الرسائل",
      "nav.login": "تسجيل الدخول",
      "nav.logout": "تسجيل الخروج",
      "nav.projects": "المشاريع",
      "nav.transactions": "المعاملات",
      "nav.settings": "الإعدادات",
      
      // Hero Section
      "hero.title": "منصة رقمية عالمية لتشغيل العقول",
      "hero.subtitle": "منظومة ذكية تربط بين مطوري الحلول الرقمية وأصحاب المشاريع حول العالم",
      "hero.cta.primary": "ابدأ الآن",
      "hero.cta.secondary": "اعرف المزيد",
      
      // Features
      "features.title": "لماذا CODEXX؟",
      "features.smart_contracts": "عقود ذكية",
      "features.smart_contracts_desc": "نظام تعاقد إلكتروني آمن مع دفعات مرحلية",
      "features.secure_payments": "مدفوعات آمنة",
      "features.secure_payments_desc": "احتجاز أموال يحمي حقوق الطرفين",
      "features.encrypted_chat": "محادثات مشفرة",
      "features.encrypted_chat_desc": "تواصل آمن ومشفر بين الأطراف",
      "features.global_network": "شبكة عالمية",
      "features.global_network_desc": "آلاف المطورين وأصحاب المشاريع حول العالم",
      
      // Dashboard
      "dashboard.profile": "الملف الشخصي",
      "dashboard.my_projects": "مشاريعي",
      "dashboard.transactions": "العمليات المالية",
      "dashboard.messages": "الرسائل",
      "dashboard.settings": "الإعدادات",
      
      // Marketplace
      "marketplace.title": "سوق الخدمات",
      "marketplace.filter": "تصفية",
      "marketplace.category": "التصنيف",
      "marketplace.price_range": "نطاق السعر",
      "marketplace.sort_by": "ترتيب حسب",
      "marketplace.all_categories": "جميع التصنيفات",
      
      // Categories
      "category.development": "تطوير",
      "category.marketing": "تسويق",
      "category.education": "تعليم",
      "category.management": "إدارة",
      "category.ai": "ذكاء اصطناعي",
      
      // Project Status
      "status.pending": "قيد الانتظار",
      "status.active": "نشط",
      "status.completed": "مكتمل",
      "status.cancelled": "ملغي",
      "status.disputed": "متنازع عليه",
      
      // Common
      "common.save": "حفظ",
      "common.cancel": "إلغاء",
      "common.delete": "حذف",
      "common.edit": "تعديل",
      "common.view": "عرض",
      "common.send": "إرسال",
      "common.back": "رجوع",
      "common.next": "التالي",
      "common.loading": "جاري التحميل...",
      "common.error": "حدث خطأ",
      "common.success": "تم بنجاح",
      
      // Footer Pages
      "footer.company": "الشركة",
      "footer.about": "عن المنصة",
      "footer.team": "الفريق",
      "footer.careers": "الوظائف",
      "footer.quick_links": "روابط سريعة",
      "footer.privacy": "سياسة الخصوصية",
      "footer.terms": "شروط الاستخدام",
      "footer.refund": "سياسة الاسترجاع",
      "footer.support": "الدعم",
      "footer.help_center": "مركز المساعدة",
      "footer.contact": "اتصل بنا",
      "footer.faq": "الأسئلة الشائعة",
    }
  },
  en: {
    translation: {
      // Navigation
      "nav.home": "Home",
      "nav.marketplace": "Marketplace",
      "nav.dashboard": "Dashboard",
      "nav.messages": "Messages",
      "nav.login": "Login",
      "nav.logout": "Logout",
      "nav.projects": "Projects",
      "nav.transactions": "Transactions",
      "nav.settings": "Settings",
      
      // Hero Section
      "hero.title": "Global Digital Platform for Mind Activation",
      "hero.subtitle": "Smart ecosystem connecting digital solution developers and project owners worldwide",
      "hero.cta.primary": "Get Started",
      "hero.cta.secondary": "Learn More",
      
      // Features
      "features.title": "Why CODEXX?",
      "features.smart_contracts": "Smart Contracts",
      "features.smart_contracts_desc": "Secure electronic contract system with milestone payments",
      "features.secure_payments": "Secure Payments",
      "features.secure_payments_desc": "Escrow system protecting both parties' rights",
      "features.encrypted_chat": "Encrypted Chat",
      "features.encrypted_chat_desc": "Secure and encrypted communication between parties",
      "features.global_network": "Global Network",
      "features.global_network_desc": "Thousands of developers and project owners worldwide",
      
      // Dashboard
      "dashboard.profile": "Profile",
      "dashboard.my_projects": "My Projects",
      "dashboard.transactions": "Transactions",
      "dashboard.messages": "Messages",
      "dashboard.settings": "Settings",
      
      // Marketplace
      "marketplace.title": "Service Marketplace",
      "marketplace.filter": "Filter",
      "marketplace.category": "Category",
      "marketplace.price_range": "Price Range",
      "marketplace.sort_by": "Sort By",
      "marketplace.all_categories": "All Categories",
      
      // Categories
      "category.development": "Development",
      "category.marketing": "Marketing",
      "category.education": "Education",
      "category.management": "Management",
      "category.ai": "Artificial Intelligence",
      
      // Project Status
      "status.pending": "Pending",
      "status.active": "Active",
      "status.completed": "Completed",
      "status.cancelled": "Cancelled",
      "status.disputed": "Disputed",
      
      // Common
      "common.save": "Save",
      "common.cancel": "Cancel",
      "common.delete": "Delete",
      "common.edit": "Edit",
      "common.view": "View",
      "common.send": "Send",
      "common.back": "Back",
      "common.next": "Next",
      "common.loading": "Loading...",
      "common.error": "An error occurred",
      "common.success": "Success",
      
      // Footer Pages
      "footer.company": "Company",
      "footer.about": "About Platform",
      "footer.team": "Team",
      "footer.careers": "Careers",
      "footer.quick_links": "Quick Links",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms of Service",
      "footer.refund": "Refund Policy",
      "footer.support": "Support",
      "footer.help_center": "Help Center",
      "footer.contact": "Contact Us",
      "footer.faq": "FAQ",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ar',
    fallbackLng: 'ar',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
