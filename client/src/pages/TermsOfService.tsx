
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';

export default function TermsOfService() {
  const { language } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 text-foreground">
        {language === 'ar' ? 'شروط الاستخدام' : 'Terms of Service'}
      </h1>

      <Card className="p-8">
        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-3 text-card-foreground">
              {language === 'ar' ? 'قبول الشروط' : 'Acceptance of Terms'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar'
                ? 'باستخدامك لمنصة CODEXX، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام المنصة.'
                : 'By using the CODEXX platform, you agree to comply with these terms and conditions. If you do not agree to any of these terms, please do not use the platform.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3 text-card-foreground">
              {language === 'ar' ? 'استخدام المنصة' : 'Platform Use'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar'
                ? 'يجب عليك استخدام المنصة بطريقة قانونية وأخلاقية. يُحظر أي استخدام ينتهك حقوق الآخرين أو القوانين المعمول بها.'
                : 'You must use the platform in a legal and ethical manner. Any use that violates the rights of others or applicable laws is prohibited.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3 text-card-foreground">
              {language === 'ar' ? 'العقود والمدفوعات' : 'Contracts and Payments'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar'
                ? 'جميع العقود على المنصة ملزمة قانونياً. يتم احتجاز المدفوعات لحماية حقوق الطرفين حتى إتمام المشروع بنجاح.'
                : 'All contracts on the platform are legally binding. Payments are held in escrow to protect both parties until successful project completion.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3 text-card-foreground">
              {language === 'ar' ? 'إنهاء الحساب' : 'Account Termination'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar'
                ? 'نحتفظ بحق تعليق أو إنهاء حسابك في حالة انتهاك هذه الشروط أو السلوك غير اللائق على المنصة.'
                : 'We reserve the right to suspend or terminate your account in case of violation of these terms or inappropriate behavior on the platform.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3 text-card-foreground">
              {language === 'ar' ? 'المسؤولية' : 'Liability'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar'
                ? 'CODEXX ليست مسؤولة عن جودة الخدمات المقدمة من المستخدمين. نحن نوفر المنصة فقط لتسهيل التواصل والتعاملات.'
                : 'CODEXX is not responsible for the quality of services provided by users. We only provide the platform to facilitate communication and transactions.'}
            </p>
          </section>
        </div>
      </Card>
    </div>
  );
}
