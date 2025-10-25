import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function FAQ() {
  const { language } = useLanguage();

  const faqs = [
    {
      question: language === 'ar' ? 'كيف يمكنني التسجيل في المنصة؟' : 'How can I register on the platform?',
      answer: language === 'ar'
        ? 'يمكنك التسجيل بسهولة من خلال النقر على زر "تسجيل الدخول" واختيار نوع حسابك (صاحب مشروع أو مطور). ستحتاج إلى تأكيد بريدك الإلكتروني ورقم هاتفك.'
        : 'You can easily register by clicking the "Login" button and choosing your account type (Project Owner or Developer). You will need to verify your email and phone number.',
    },
    {
      question: language === 'ar' ? 'كيف يعمل نظام الدفع الآمن؟' : 'How does the secure payment system work?',
      answer: language === 'ar'
        ? 'نستخدم نظام احتجاز الأموال (Escrow) حيث يتم احتجاز المبلغ الكامل عند بدء المشروع ويتم تحريره تدريجياً عند إكمال المراحل المتفق عليها.'
        : 'We use an Escrow system where the full amount is held at project start and released gradually upon completion of agreed milestones.',
    },
    {
      question: language === 'ar' ? 'ما هي رسوم المنصة؟' : 'What are the platform fees?',
      answer: language === 'ar'
        ? 'تتقاضى المنصة نسبة 5% من قيمة المشروع كرسوم خدمة. هذه الرسوم تغطي تكاليف الأمان والدعم والبنية التحتية.'
        : 'The platform charges 5% of the project value as a service fee. This fee covers security, support, and infrastructure costs.',
    },
    {
      question: language === 'ar' ? 'كيف يمكنني استرجاع أموالي؟' : 'How can I get a refund?',
      answer: language === 'ar'
        ? 'في حالة إلغاء المشروع أو الإخلال بالعقد، يتم استرجاع المبلغ المتبقي تلقائياً خلال 3-5 أيام عمل.'
        : 'In case of project cancellation or contract breach, the remaining amount is automatically refunded within 3-5 business days.',
    },
    {
      question: language === 'ar' ? 'هل المحادثات مشفرة؟' : 'Are conversations encrypted?',
      answer: language === 'ar'
        ? 'نعم، جميع المحادثات على المنصة مشفرة بتشفير طرفي (End-to-End Encryption) لضمان خصوصية وأمان تواصلك.'
        : 'Yes, all conversations on the platform are encrypted with End-to-End Encryption to ensure privacy and security of your communication.',
    },
    {
      question: language === 'ar' ? 'كيف أتعامل مع نزاع؟' : 'How do I handle a dispute?',
      answer: language === 'ar'
        ? 'يمكنك فتح طلب نزاع من خلال لوحة التحكم. سيقوم فريقنا بالتحقيق واتخاذ القرار المناسب بناءً على الأدلة المقدمة.'
        : 'You can open a dispute request through the dashboard. Our team will investigate and make an appropriate decision based on the evidence provided.',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-4xl font-bold mb-4 text-foreground">
        {language === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
      </h1>
      <p className="text-muted-foreground mb-8">
        {language === 'ar'
          ? 'إجابات على الأسئلة الأكثر شيوعاً حول المنصة'
          : 'Answers to the most common questions about the platform'}
      </p>

      <Card className="p-6">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-start">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Card>
    </div>
  );
}