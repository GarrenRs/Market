import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Globe, 
  Shield, 
  MessageSquare, 
  Users, 
  Star, 
  Check,
  Code,
  Zap,
  TrendingUp,
  Award,
  Clock,
  DollarSign,
  Lock,
  ChevronRight,
  Briefcase
} from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function Landing() {
  const { t } = useTranslation();
  const { language, toggleLanguage } = useLanguage();

  const features = [
    {
      icon: Shield,
      title: t('features.smart_contracts'),
      description: t('features.smart_contracts_desc'),
    },
    {
      icon: Lock,
      title: t('features.secure_payments'),
      description: t('features.secure_payments_desc'),
    },
    {
      icon: MessageSquare,
      title: t('features.encrypted_chat'),
      description: t('features.encrypted_chat_desc'),
    },
    {
      icon: Users,
      title: t('features.global_network'),
      description: t('features.global_network_desc'),
    },
  ];

  const howItWorks = [
    {
      step: '1',
      title: language === 'ar' ? 'إنشاء حساب مجاني' : 'Create Free Account',
      description: language === 'ar' 
        ? 'سجل واختر دورك: صاحب مشروع، مطور، أو وسيط'
        : 'Sign up and choose your role: Client, Developer, or Intermediary',
      icon: Users,
    },
    {
      step: '2',
      title: language === 'ar' ? 'تصفح أو انشر خدماتك' : 'Browse or Post Services',
      description: language === 'ar'
        ? 'ابحث عن الخدمات المناسبة أو انشر مشروعك'
        : 'Find suitable services or post your project',
      icon: Code,
    },
    {
      step: '3',
      title: language === 'ar' ? 'توقيع عقد ذكي' : 'Sign Smart Contract',
      description: language === 'ar'
        ? 'نظام تعاقد آمن بدفعات مرحلية محمية'
        : 'Secure contract system with protected milestone payments',
      icon: Shield,
    },
    {
      step: '4',
      title: language === 'ar' ? 'تنفيذ واستلام' : 'Execute & Deliver',
      description: language === 'ar'
        ? 'عمل احترافي مع ضمان حقوق الطرفين'
        : 'Professional work with guaranteed rights for both parties',
      icon: Award,
    },
  ];

  const categories = [
    {
      icon: Code,
      name: language === 'ar' ? 'تطوير البرمجيات' : 'Software Development',
      count: language === 'ar' ? '+2,500 خدمة' : '2,500+ Services',
    },
    {
      icon: TrendingUp,
      name: language === 'ar' ? 'التسويق الرقمي' : 'Digital Marketing',
      count: language === 'ar' ? '+1,800 خدمة' : '1,800+ Services',
    },
    {
      icon: Zap,
      name: language === 'ar' ? 'الذكاء الاصطناعي' : 'Artificial Intelligence',
      count: language === 'ar' ? '+900 خدمة' : '900+ Services',
    },
    {
      icon: Users,
      name: language === 'ar' ? 'إدارة المشاريع' : 'Project Management',
      count: language === 'ar' ? '+1,200 خدمة' : '1,200+ Services',
    },
  ];

  const stats = [
    { value: '10,000+', label: language === 'ar' ? 'مشروع مكتمل' : 'Completed Projects' },
    { value: '5,000+', label: language === 'ar' ? 'مطور موثوق' : 'Trusted Developers' },
    { value: '15M+', label: language === 'ar' ? 'دولار متداول' : 'Dollars Transacted' },
    { value: '95%', label: language === 'ar' ? 'رضا العملاء' : 'Client Satisfaction' },
  ];

  const testimonials = [
    {
      name: language === 'ar' ? 'أحمد محمد' : 'Ahmed Mohamed',
      role: language === 'ar' ? 'مدير مشروع' : 'Project Manager',
      company: language === 'ar' ? 'شركة التقنية المتقدمة' : 'Advanced Tech Co.',
      comment: language === 'ar' 
        ? 'منصة رائعة ساعدتني في إيجاد أفضل المطورين لمشروعي. نظام الدفع الآمن أعطاني ثقة كاملة.'
        : 'Amazing platform that helped me find the best developers for my project. The secure payment system gave me complete confidence.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'سارة علي' : 'Sarah Ali',
      role: language === 'ar' ? 'مطورة تطبيقات' : 'App Developer',
      company: language === 'ar' ? 'مستقلة' : 'Freelancer',
      comment: language === 'ar'
        ? 'حصلت على العديد من المشاريع المميزة من خلال CODEXX. النظام المالي عادل ويحمي حقوقي كمطور.'
        : 'Got many excellent projects through CODEXX. The financial system is fair and protects my rights as a developer.',
      rating: 5,
    },
    {
      name: language === 'ar' ? 'محمد خالد' : 'Mohamed Khaled',
      role: language === 'ar' ? 'مهندس برمجيات' : 'Software Engineer',
      company: language === 'ar' ? 'شركة الابتكار' : 'Innovation Corp',
      comment: language === 'ar'
        ? 'أفضل منصة للعمل الحر في المنطقة. الدعم ممتاز والأدوات احترافية.'
        : 'Best freelancing platform in the region. Excellent support and professional tools.',
      rating: 5,
    },
  ];

  const benefits = [
    {
      title: language === 'ar' ? 'للمطورين' : 'For Developers',
      items: [
        language === 'ar' ? 'مشاريع عالية الجودة' : 'High-quality projects',
        language === 'ar' ? 'دفعات مضمونة' : 'Guaranteed payments',
        language === 'ar' ? 'بناء سمعة قوية' : 'Build strong reputation',
        language === 'ar' ? 'عملاء من جميع أنحاء العالم' : 'Clients worldwide',
      ],
      icon: Code,
      color: 'from-blue-500/20 to-blue-500/10',
    },
    {
      title: language === 'ar' ? 'لأصحاب المشاريع' : 'For Project Owners',
      items: [
        language === 'ar' ? 'مطورون محترفون' : 'Professional developers',
        language === 'ar' ? 'حماية كاملة للأموال' : 'Full fund protection',
        language === 'ar' ? 'تسليم بالمواعيد' : 'Timely delivery',
        language === 'ar' ? 'دعم فني متواصل' : 'Continuous support',
      ],
      icon: Briefcase,
      color: 'from-primary/20 to-primary/10',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary via-primary/80 to-primary/60 flex items-center justify-center">
                <span className="text-xl font-bold text-black">CX</span>
              </div>
              <span className="text-xl font-bold text-foreground">CODEXX</span>
            </div>

            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleLanguage}
                data-testid="button-language-toggle"
                className="text-foreground hover:text-primary"
              >
                <Globe className="w-4 h-4 ltr:mr-2 rtl:ml-2" />
                {language === 'ar' ? 'English' : 'عربي'}
              </Button>

              <Button
                variant="outline"
                size="sm"
                asChild
                data-testid="button-login"
                className="border-primary text-primary hover:bg-primary hover:text-black"
              >
                <a href="/auth">{t('nav.login')}</a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black/95 to-primary/10" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 ltr:left-20 rtl:right-20 w-72 h-72 bg-primary/30 rounded-full blur-3xl" />
          <div className="absolute bottom-20 ltr:right-20 rtl:left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-20 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            {t('hero.title')}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="px-8 py-6 text-lg bg-primary hover:bg-primary/90 text-black font-semibold"
              asChild
              data-testid="button-get-started"
            >
              <a href="/auth">
                {t('hero.cta.primary')}
                <ChevronRight className="w-5 h-5 ltr:ml-2 rtl:mr-2" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-8 py-6 text-lg border-primary text-primary hover:bg-primary/10"
              data-testid="button-learn-more"
            >
              {t('hero.cta.secondary')}
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center" data-testid={`stat-${index}`}>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">
            {t('features.title')}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-card border border-card-border hover-elevate active-elevate-2 transition-all duration-200"
                  data-testid={`feature-${index}`}
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-card-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
            {language === 'ar' ? 'كيف يعمل النظام؟' : 'How It Works?'}
          </h2>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
            {language === 'ar'
              ? 'أربع خطوات بسيطة للبدء في رحلتك مع CODEXX'
              : 'Four simple steps to start your journey with CODEXX'}
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="relative">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-primary text-black font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                      {item.step}
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  {index < howItWorks.length - 1 && (
                    <div className="hidden lg:block absolute top-8 ltr:left-full rtl:right-full ltr:-translate-x-1/2 rtl:translate-x-1/2 w-full">
                      <ChevronRight className="w-6 h-6 text-primary/30 mx-auto ltr:block rtl:hidden" />
                      <ChevronRight className="w-6 h-6 text-primary/30 mx-auto ltr:hidden rtl:block rotate-180" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">
            {language === 'ar' ? 'تصفح حسب التصنيف' : 'Browse by Category'}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card key={index} className="p-6 hover-elevate cursor-pointer transition-all duration-200">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-1 text-card-foreground">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{category.count}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className={`p-8 bg-gradient-to-br ${benefit.color}`}>
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-6 text-card-foreground">
                    {benefit.title}
                  </h3>
                  <ul className="space-y-3">
                    {benefit.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-card-foreground">
                        <Check className="w-5 h-5 text-primary flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">
            {language === 'ar' ? 'آراء العملاء' : 'Client Testimonials'}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-8 rounded-xl bg-card border border-card-border"
                data-testid={`testimonial-${index}`}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-card-foreground mb-6 text-lg leading-relaxed">
                  "{testimonial.comment}"
                </p>
                <div>
                  <div className="font-semibold text-card-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  <div className="text-xs text-muted-foreground mt-1">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary/90 to-primary/80">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
            {language === 'ar' ? 'ابدأ رحلتك معنا اليوم' : 'Start Your Journey With Us Today'}
          </h2>
          <p className="text-xl mb-8 text-black/80">
            {language === 'ar' 
              ? 'انضم إلى آلاف المطورين وأصحاب المشاريع حول العالم'
              : 'Join thousands of developers and project owners worldwide'}
          </p>
          <Button
            size="lg"
            className="px-10 py-6 text-lg bg-black hover:bg-gray-900 text-white font-semibold"
            asChild
            data-testid="button-join-now"
          >
            <a href="/auth">
              {language === 'ar' ? 'انضم الآن مجاناً' : 'Join Now For Free'}
              <ChevronRight className="w-5 h-5 ltr:ml-2 rtl:mr-2" />
            </a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary via-primary/80 to-primary/60 flex items-center justify-center">
                  <span className="text-sm font-bold text-black">CX</span>
                </div>
                <span className="text-lg font-bold text-white">CODEXX</span>
              </div>
              <p className="text-gray-400 text-sm">
                {language === 'ar' 
                  ? 'منصة رقمية عالمية لربط المطورين وأصحاب المشاريع'
                  : 'Global digital platform connecting developers and project owners'}
              </p>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">
                {language === 'ar' ? 'الشركة' : 'Company'}
              </h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="/about" className="hover:text-primary transition-colors">{language === 'ar' ? 'عن المنصة' : 'About'}</a></li>
                <li><a href="/team" className="hover:text-primary transition-colors">{language === 'ar' ? 'الفريق' : 'Team'}</a></li>
                <li><a href="/careers" className="hover:text-primary transition-colors">{language === 'ar' ? 'الوظائف' : 'Careers'}</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">
                {language === 'ar' ? 'روابط سريعة' : 'Quick Links'}
              </h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="/privacy" className="hover:text-primary transition-colors">{language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}</a></li>
                <li><a href="/terms" className="hover:text-primary transition-colors">{language === 'ar' ? 'شروط الاستخدام' : 'Terms of Service'}</a></li>
                <li><a href="/refund" className="hover:text-primary transition-colors">{language === 'ar' ? 'سياسة الاسترجاع' : 'Refund Policy'}</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">
                {language === 'ar' ? 'الدعم' : 'Support'}
              </h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="/help" className="hover:text-primary transition-colors">{language === 'ar' ? 'مركز المساعدة' : 'Help Center'}</a></li>
                <li><a href="/contact" className="hover:text-primary transition-colors">{language === 'ar' ? 'اتصل بنا' : 'Contact Us'}</a></li>
                <li><a href="/faq" className="hover:text-primary transition-colors">{language === 'ar' ? 'الأسئلة الشائعة' : 'FAQ'}</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-gray-400 text-sm">
            <p>© 2024 CODEXX. {language === 'ar' ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}