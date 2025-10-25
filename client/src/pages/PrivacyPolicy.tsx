
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';

export default function PrivacyPolicy() {
  const { language } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 text-foreground">
        {language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
      </h1>

      <Card className="p-8">
        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-3 text-card-foreground">
              {language === 'ar' ? 'جمع المعلومات' : 'Information Collection'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar'
                ? 'نقوم بجمع المعلومات التي تقدمها لنا عند إنشاء حساب، مثل الاسم والبريد الإلكتروني ورقم الهاتف. كما نجمع معلومات حول استخدامك للمنصة لتحسين خدماتنا.'
                : 'We collect information you provide when creating an account, such as name, email, and phone number. We also collect information about your platform usage to improve our services.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3 text-card-foreground">
              {language === 'ar' ? 'استخدام المعلومات' : 'Use of Information'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar'
                ? 'نستخدم معلوماتك لتوفير وتحسين خدماتنا، ومعالجة المعاملات، وإرسال الإشعارات المهمة، وضمان أمان حسابك.'
                : 'We use your information to provide and improve our services, process transactions, send important notifications, and ensure account security.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3 text-card-foreground">
              {language === 'ar' ? 'حماية البيانات' : 'Data Protection'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar'
                ? 'نستخدم تشفير AES-256 لحماية جميع البيانات الحساسة. لا نشارك معلوماتك مع أي جهة ثالثة دون موافقتك الصريحة.'
                : 'We use AES-256 encryption to protect all sensitive data. We do not share your information with third parties without your explicit consent.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3 text-card-foreground">
              {language === 'ar' ? 'حقوقك' : 'Your Rights'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar'
                ? 'يمكنك طلب الوصول إلى بياناتك أو تعديلها أو حذفها في أي وقت. كما يمكنك إلغاء الاشتراك في الاتصالات التسويقية.'
                : 'You can request access to, modify, or delete your data at any time. You can also unsubscribe from marketing communications.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3 text-card-foreground">
              {language === 'ar' ? 'تحديثات السياسة' : 'Policy Updates'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar'
                ? 'قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنبلغك بأي تغييرات مهمة عبر البريد الإلكتروني.'
                : 'We may update this privacy policy from time to time. We will notify you of any significant changes via email.'}
            </p>
          </section>
        </div>
      </Card>
    </div>
  );
}
