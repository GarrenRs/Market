import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Target, Eye, Award, Users } from 'lucide-react';

export default function About() {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-4xl font-bold mb-8 text-foreground">
        {language === 'ar' ? 'عن المنصة' : 'About Platform'}
      </h1>

      <Card className="p-8 mb-8">
        <h2 className="text-2xl font-bold mb-4 text-card-foreground">
          {language === 'ar' ? 'من نحن' : 'Who We Are'}
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          {language === 'ar'
            ? 'CODEXX هي منصة رقمية عالمية رائدة تربط بين مطوري الحلول الرقمية وأصحاب المشاريع حول العالم. نوفر بيئة آمنة ومبتكرة تمكن المحترفين من التعاون وتنفيذ المشاريع بكفاءة عالية.'
            : 'CODEXX is a leading global digital platform connecting digital solution developers and project owners worldwide. We provide a secure and innovative environment that enables professionals to collaborate and execute projects with high efficiency.'}
        </p>
      </Card>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
            <Target className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-card-foreground">
            {language === 'ar' ? 'رؤيتنا' : 'Our Vision'}
          </h3>
          <p className="text-muted-foreground">
            {language === 'ar'
              ? 'بناء منظومة ذكية تربط بين مطوري الحلول الرقمية وأصحاب المشاريع حول العالم عبر نظام تشغيل عادل وآمن.'
              : 'Building a smart ecosystem connecting digital solution developers and project owners worldwide through a fair and secure operating system.'}
          </p>
        </Card>

        <Card className="p-6">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
            <Eye className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-card-foreground">
            {language === 'ar' ? 'رسالتنا' : 'Our Mission'}
          </h3>
          <p className="text-muted-foreground">
            {language === 'ar'
              ? 'تمكين المطورين وأصحاب المشاريع من تحقيق أهدافهم من خلال توفير منصة آمنة وموثوقة تدعم الابتكار والتعاون.'
              : 'Empowering developers and project owners to achieve their goals by providing a secure and reliable platform that supports innovation and collaboration.'}
          </p>
        </Card>
      </div>

      <Card className="p-8">
        <h2 className="text-2xl font-bold mb-6 text-card-foreground">
          {language === 'ar' ? 'قيمنا' : 'Our Values'}
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
              <Award className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2 text-card-foreground">
              {language === 'ar' ? 'الجودة' : 'Quality'}
            </h3>
            <p className="text-sm text-muted-foreground">
              {language === 'ar'
                ? 'نلتزم بتقديم أعلى معايير الجودة في جميع خدماتنا'
                : 'We commit to delivering the highest quality standards in all our services'}
            </p>
          </div>
          <div>
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2 text-card-foreground">
              {language === 'ar' ? 'الشفافية' : 'Transparency'}
            </h3>
            <p className="text-sm text-muted-foreground">
              {language === 'ar'
                ? 'نؤمن بالشفافية الكاملة في جميع معاملاتنا'
                : 'We believe in complete transparency in all our transactions'}
            </p>
          </div>
          <div>
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
              <Award className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2 text-card-foreground">
              {language === 'ar' ? 'الأمان' : 'Security'}
            </h3>
            <p className="text-sm text-muted-foreground">
              {language === 'ar'
                ? 'حماية بياناتك وأموالك هي أولويتنا القصوى'
                : 'Protecting your data and funds is our top priority'}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}