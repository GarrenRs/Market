import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Book, MessageCircle, Shield, CreditCard } from 'lucide-react';

export default function HelpCenter() {
  const { language } = useLanguage();

  const categories = [
    {
      icon: Book,
      title: language === 'ar' ? 'البدء' : 'Getting Started',
      articles: language === 'ar' ? '12 مقال' : '12 Articles',
    },
    {
      icon: CreditCard,
      title: language === 'ar' ? 'المدفوعات' : 'Payments',
      articles: language === 'ar' ? '8 مقالات' : '8 Articles',
    },
    {
      icon: MessageCircle,
      title: language === 'ar' ? 'التواصل' : 'Communication',
      articles: language === 'ar' ? '6 مقالات' : '6 Articles',
    },
    {
      icon: Shield,
      title: language === 'ar' ? 'الأمان' : 'Security',
      articles: language === 'ar' ? '10 مقالات' : '10 Articles',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-4xl font-bold mb-4 text-foreground">
        {language === 'ar' ? 'مركز المساعدة' : 'Help Center'}
      </h1>
      <p className="text-muted-foreground mb-8">
        {language === 'ar'
          ? 'ابحث عن إجابات لأسئلتك أو تواصل مع فريق الدعم'
          : 'Find answers to your questions or contact our support team'}
      </p>

      <div className="mb-8">
        <div className="relative max-w-2xl">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder={language === 'ar' ? 'ابحث في مركز المساعدة...' : 'Search help center...'}
            className="ps-10"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category, index) => {
          const Icon = category.icon;
          return (
            <Card key={index} className="p-6 hover-elevate cursor-pointer">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-card-foreground">{category.title}</h3>
              <p className="text-sm text-muted-foreground">{category.articles}</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}