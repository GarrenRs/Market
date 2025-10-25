import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, DollarSign } from 'lucide-react';

export default function Careers() {
  const { language } = useLanguage();

  const jobs = [
    {
      title: language === 'ar' ? 'مطور Full Stack' : 'Full Stack Developer',
      location: language === 'ar' ? 'عن بعد' : 'Remote',
      type: language === 'ar' ? 'دوام كامل' : 'Full-time',
      salary: language === 'ar' ? '5000-8000$' : '$5000-8000',
    },
    {
      title: language === 'ar' ? 'مصمم UI/UX' : 'UI/UX Designer',
      location: language === 'ar' ? 'عن بعد' : 'Remote',
      type: language === 'ar' ? 'دوام كامل' : 'Full-time',
      salary: language === 'ar' ? '4000-6000$' : '$4000-6000',
    },
    {
      title: language === 'ar' ? 'مدير منتج' : 'Product Manager',
      location: language === 'ar' ? 'عن بعد' : 'Remote',
      type: language === 'ar' ? 'دوام كامل' : 'Full-time',
      salary: language === 'ar' ? '6000-9000$' : '$6000-9000',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-4xl font-bold mb-4 text-foreground">
        {language === 'ar' ? 'الوظائف المتاحة' : 'Job Opportunities'}
      </h1>
      <p className="text-muted-foreground mb-8 max-w-2xl">
        {language === 'ar'
          ? 'انضم إلى فريقنا المتنامي وساعدنا في بناء مستقبل العمل الحر'
          : 'Join our growing team and help us build the future of freelancing'}
      </p>

      <div className="space-y-6">
        {jobs.map((job, index) => (
          <Card key={index} className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-3 text-card-foreground">{job.title}</h3>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {job.type}
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    {job.salary}
                  </div>
                </div>
              </div>
              <Button className="bg-primary hover:bg-primary/90 text-black">
                {language === 'ar' ? 'قدم الآن' : 'Apply Now'}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}