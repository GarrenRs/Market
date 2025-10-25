import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Mail, Linkedin } from 'lucide-react';

export default function Team() {
  const { language } = useLanguage();

  const teamMembers = [
    {
      name: language === 'ar' ? 'أحمد محمد' : 'Ahmed Mohamed',
      role: language === 'ar' ? 'المؤسس والرئيس التنفيذي' : 'Founder & CEO',
      image: '/favicon.png',
    },
    {
      name: language === 'ar' ? 'فاطمة علي' : 'Fatima Ali',
      role: language === 'ar' ? 'المدير التقني' : 'CTO',
      image: '/favicon.png',
    },
    {
      name: language === 'ar' ? 'محمد خالد' : 'Mohamed Khaled',
      role: language === 'ar' ? 'مدير المنتج' : 'Product Manager',
      image: '/favicon.png',
    },
    {
      name: language === 'ar' ? 'سارة أحمد' : 'Sarah Ahmed',
      role: language === 'ar' ? 'مديرة التسويق' : 'Marketing Manager',
      image: '/favicon.png',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-4xl font-bold mb-4 text-foreground">
        {language === 'ar' ? 'فريق العمل' : 'Our Team'}
      </h1>
      <p className="text-muted-foreground mb-8 max-w-2xl">
        {language === 'ar'
          ? 'تعرف على الفريق الذي يعمل بجد لجعل CODEXX أفضل منصة للعمل الحر'
          : 'Meet the team working hard to make CODEXX the best freelancing platform'}
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {teamMembers.map((member, index) => (
          <Card key={index} className="p-6 text-center hover-elevate">
            <div className="w-24 h-24 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center">
              <span className="text-3xl font-bold text-primary">
                {member.name.charAt(0)}
              </span>
            </div>
            <h3 className="font-bold text-lg mb-1 text-card-foreground">{member.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{member.role}</p>
            <div className="flex justify-center gap-3">
              <button className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20">
                <Mail className="w-4 h-4 text-primary" />
              </button>
              <button className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20">
                <Linkedin className="w-4 h-4 text-primary" />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}