import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import {
  DollarSign,
  ArrowDownCircle,
  ArrowUpCircle,
  Clock,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import type { Transaction } from '@shared/schema';

export default function Transactions() {
  const { t } = useTranslation();
  const { language } = useLanguage();

  const { data: transactions, isLoading } = useQuery<Transaction[]>({
    queryKey: ['/api/transactions'],
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return <ArrowDownCircle className="w-5 h-5 text-green-500" />;
      case 'withdrawal':
        return <ArrowUpCircle className="w-5 h-5 text-blue-500" />;
      case 'milestone_payment':
        return <DollarSign className="w-5 h-5 text-primary" />;
      case 'refund':
        return <ArrowUpCircle className="w-5 h-5 text-orange-500" />;
      default:
        return <DollarSign className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-blue-500" />;
      case 'failed':
      case 'refunded':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'pending':
        return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
      case 'failed':
      case 'refunded':
        return 'bg-red-500/10 text-red-600 border-red-500/20';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, { ar: string; en: string }> = {
      deposit: { ar: 'إيداع', en: 'Deposit' },
      withdrawal: { ar: 'سحب', en: 'Withdrawal' },
      escrow_hold: { ar: 'احتجاز', en: 'Escrow Hold' },
      milestone_payment: { ar: 'دفعة مرحلية', en: 'Milestone Payment' },
      refund: { ar: 'استرجاع', en: 'Refund' },
    };
    return labels[type]?.[language] || type;
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, { ar: string; en: string }> = {
      pending: { ar: 'قيد الانتظار', en: 'Pending' },
      completed: { ar: 'مكتمل', en: 'Completed' },
      failed: { ar: 'فشل', en: 'Failed' },
      refunded: { ar: 'تم الاسترجاع', en: 'Refunded' },
    };
    return labels[status]?.[language] || status;
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          {t('dashboard.transactions')}
        </h1>
        <p className="text-muted-foreground text-lg">
          {language === 'ar'
            ? 'تتبع جميع العمليات المالية والدفعات'
            : 'Track all your financial transactions and payments'}
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <Card key={i} className="p-6">
              <div className="flex items-center gap-4">
                <Skeleton className="h-12 w-12 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-1/2" />
                  <Skeleton className="h-4 w-1/4" />
                </div>
                <Skeleton className="h-6 w-24" />
              </div>
            </Card>
          ))}
        </div>
      ) : transactions && transactions.length > 0 ? (
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <Card
              key={transaction.id}
              className="p-6 hover-elevate transition-all duration-200"
              data-testid={`transaction-${transaction.id}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 rounded-lg bg-card border border-card-border flex items-center justify-center flex-shrink-0">
                    {getTypeIcon(transaction.type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-card-foreground">
                        {getTypeLabel(transaction.type)}
                      </h3>
                      <Badge
                        className={`${getStatusColor(transaction.status)} flex items-center gap-1`}
                        data-testid={`status-${transaction.id}`}
                      >
                        {getStatusIcon(transaction.status)}
                        {getStatusLabel(transaction.status)}
                      </Badge>
                    </div>

                    {transaction.description && (
                      <p className="text-sm text-muted-foreground mb-2">
                        {transaction.description}
                      </p>
                    )}

                    <div className="text-xs text-muted-foreground">
                      {new Date(transaction.createdAt!).toLocaleDateString(language, {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <div
                    className={`text-2xl font-bold ${
                      transaction.type === 'deposit' || transaction.type === 'milestone_payment'
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {transaction.type === 'deposit' || transaction.type === 'milestone_payment' ? '+' : '-'}
                    ${transaction.amount}
                  </div>
                  {transaction.paypalOrderId && (
                    <div className="text-xs text-muted-foreground mt-1">
                      PayPal: {transaction.paypalOrderId.substring(0, 8)}...
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <DollarSign className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h3 className="text-xl font-semibold text-foreground mb-2">
            {language === 'ar' ? 'لا توجد معاملات بعد' : 'No transactions yet'}
          </h3>
          <p className="text-muted-foreground">
            {language === 'ar'
              ? 'ستظهر جميع معاملاتك المالية هنا'
              : 'All your financial transactions will appear here'}
          </p>
        </Card>
      )}
    </div>
  );
}
