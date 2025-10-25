
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactUs() {
  const { language } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-4xl font-bold mb-8 text-foreground">
        {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-card-foreground">
              {language === 'ar' ? 'أرسل رسالة' : 'Send Message'}
            </h2>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    {language === 'ar' ? 'الاسم' : 'Name'}
                  </label>
                  <Input placeholder={language === 'ar' ? 'أدخل اسمك' : 'Enter your name'} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                  </label>
                  <Input type="email" placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-card-foreground">
                  {language === 'ar' ? 'الموضوع' : 'Subject'}
                </label>
                <Input placeholder={language === 'ar' ? 'موضوع الرسالة' : 'Message subject'} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-card-foreground">
                  {language === 'ar' ? 'الرسالة' : 'Message'}
                </label>
                <Textarea 
                  rows={6}
                  placeholder={language === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                />
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90 text-black">
                {language === 'ar' ? 'إرسال الرسالة' : 'Send Message'}
              </Button>
            </form>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold mb-2 text-card-foreground">
              {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
            </h3>
            <p className="text-muted-foreground">support@codexx.com</p>
          </Card>

          <Card className="p-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold mb-2 text-card-foreground">
              {language === 'ar' ? 'الهاتف' : 'Phone'}
            </h3>
            <p className="text-muted-foreground">+1 (555) 123-4567</p>
          </Card>

          <Card className="p-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold mb-2 text-card-foreground">
              {language === 'ar' ? 'العنوان' : 'Address'}
            </h3>
            <p className="text-muted-foreground">
              {language === 'ar' ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
