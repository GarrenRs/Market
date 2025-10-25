
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';

export default function RefundPolicy() {
  const { language } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 text-foreground">
        {language === 'ar' ? 'سياسة الاسترجاع' : 'Refund Policy'}
      </h1>

      <Card className="p-8">
        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-3 text-card-foreground">
              {language === 'ar' ? 'نظام احتجاز الأموال' : 'Escrow System'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar'
                ? 'يتم احتجاز المبلغ الكامل عند بدء المشروع لحماية حقوق كلا الطرفين. يتم تحرير الدفعات تدريجياً عند إنجاز المراحل المتفق عليها.'
                : 'The full amount is held in escrow when starting a project to protect both parties. Payments are released gradually upon completion of agreed milestones.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3 text-card-foreground">
              {language === 'ar' ? 'الاسترجاع عند التوقف' : 'Refund on Cancellation'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar'
                ? 'في حالة توقف المشروع أو الإخلال بالعقد من قبل مقدم الخدمة، يتم استرجاع المبلغ المتبقي فوراً إلى صاحب المشروع.'
                : 'In case of project cancellation or contract breach by the service provider, the remaining amount is immediately refunded to the project owner.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3 text-card-foreground">
              {language === 'ar' ? 'النزاعات' : 'Disputes'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar'
                ? 'في حالة وجود نزاع، سيتدخل فريق CODEXX للتحقيق واتخاذ القرار المناسب بناءً على الأدلة المقدمة من كلا الطرفين.'
                : 'In case of a dispute, the CODEXX team will intervene to investigate and make an appropriate decision based on evidence from both parties.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3 text-card-foreground">
              {language === 'ar' ? 'مدة الاسترجاع' : 'Refund Timeline'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar'
                ? 'يتم معالجة طلبات الاسترجاع خلال 3-5 أيام عمل. قد تستغرق عودة الأموال إلى حسابك 7-10 أيام حسب طريقة الدفع.'
                : 'Refund requests are processed within 3-5 business days. Funds may take 7-10 days to return to your account depending on the payment method.'}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3 text-card-foreground">
              {language === 'ar' ? 'الرسوم' : 'Fees'}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {language === 'ar'
                ? 'في حالة الإلغاء قبل بدء العمل، يتم استرجاع كامل المبلغ. بعد بدء العمل، يتم خصم رسوم المنصة من المبلغ المسترجع.'
                : 'In case of cancellation before work begins, the full amount is refunded. After work starts, platform fees are deducted from the refunded amount.'}
            </p>
          </section>
        </div>
      </Card>
    </div>
  );
}
