import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  TrendingUp,
  Briefcase,
  DollarSign,
  MessageSquare,
  ArrowUpRight,
  Clock,
} from 'lucide-react';
import { Link } from 'wouter';
import type { Project, Service } from '@shared/schema';

export default function Home() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { language } = useLanguage();

  const { data: projects, isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: ['/api/projects'],
  });

  const { data: recentServices, isLoading: servicesLoading } = useQuery<Service[]>({
    queryKey: ['/api/services/recent'],
  });

  const stats = [
    {
      icon: Briefcase,
      label: language === 'ar' ? 'المشاريع النشطة' : 'Active Projects',
      value: projects?.filter(p => p.status === 'active').length || 0,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      testId: 'stat-active-projects',
    },
    {
      icon: Clock,
      label: language === 'ar' ? 'قيد الانتظار' : 'Pending',
      value: projects?.filter(p => p.status === 'pending').length || 0,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      testId: 'stat-pending-projects',
    },
    {
      icon: DollarSign,
      label: language === 'ar' ? 'الرصيد المتاح' : 'Available Balance',
      value: `$${user?.balance || '0.00'}`,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
      testId: 'stat-balance',
    },
    {
      icon: TrendingUp,
      label: language === 'ar' ? 'المشاريع المكتملة' : 'Completed',
      value: user?.totalProjects || 0,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      testId: 'stat-total-projects',
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid="welcome-message">
          {language === 'ar' ? 'مرحباً،' : 'Welcome,'} {user?.firstName || user?.email?.split('@')[0] || (language === 'ar' ? 'مستخدم' : 'User')}!
        </h1>
        <p className="text-muted-foreground text-lg">
          {language === 'ar' ? 'إليك نظرة عامة على نشاطك على المنصة' : 'Here\'s an overview of your platform activity'}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card
              key={index}
              className="p-6 hover-elevate transition-all duration-200"
              data-testid={stat.testId}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-card-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-card-foreground">
              {language === 'ar' ? 'المشاريع الأخيرة' : 'Recent Projects'}
            </h2>
            <Button variant="ghost" size="sm" asChild data-testid="button-view-all-projects">
              <Link href="/projects">
                {language === 'ar' ? 'عرض الكل' : 'View All'}
                <ArrowUpRight className="w-4 h-4 ltr:ml-1 rtl:mr-1" />
              </Link>
            </Button>
          </div>

          <div className="space-y-4">
            {projectsLoading ? (
              <>
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <Skeleton className="h-12 w-12 rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  </div>
                ))}
              </>
            ) : projects && projects.length > 0 ? (
              projects.slice(0, 3).map((project) => (
                <div
                  key={project.id}
                  className="flex items-start gap-4 p-4 rounded-lg border border-card-border hover-elevate"
                  data-testid={`project-${project.id}`}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-card-foreground truncate mb-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {language === 'ar' ? 'الحالة:' : 'Status:'}{' '}
                      <span className="text-primary">{t(`status.${project.status}`)}</span>
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-semibold text-primary">${project.totalAmount}</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>{language === 'ar' ? 'لا توجد مشاريع حالياً' : 'No projects yet'}</p>
              </div>
            )}
          </div>
        </Card>

        {/* Featured Services */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-card-foreground">
              {language === 'ar' ? 'خدمات مميزة' : 'Featured Services'}
            </h2>
            <Button variant="ghost" size="sm" asChild data-testid="button-view-marketplace">
              <Link href="/marketplace">
                {language === 'ar' ? 'تصفح السوق' : 'Browse Marketplace'}
                <ArrowUpRight className="w-4 h-4 ltr:ml-1 rtl:mr-1" />
              </Link>
            </Button>
          </div>

          <div className="space-y-4">
            {servicesLoading ? (
              <>
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <Skeleton className="h-16 w-16 rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  </div>
                ))}
              </>
            ) : recentServices && recentServices.length > 0 ? (
              recentServices.slice(0, 3).map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.id}`}
                  className="flex items-start gap-4 p-4 rounded-lg border border-card-border hover-elevate block"
                  data-testid={`service-${service.id}`}
                >
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{service.category === 'development' ? '💻' : '📱'}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-card-foreground truncate mb-1">
                      {language === 'ar' ? service.title : service.titleEn || service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
                      {language === 'ar' ? service.description : service.descriptionEn || service.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {t(`category.${service.category}`)}
                      </span>
                      <span className="font-semibold text-primary">${service.price}</span>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>{language === 'ar' ? 'لا توجد خدمات متاحة حالياً' : 'No services available yet'}</p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-xl font-bold text-foreground mb-4">
          {language === 'ar' ? 'إجراءات سريعة' : 'Quick Actions'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button
            variant="outline"
            size="lg"
            asChild
            className="h-auto py-6 justify-start hover-elevate"
            data-testid="button-quick-new-project"
          >
            <Link href="/projects/new">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-primary" />
                </div>
                <div className="text-right rtl:text-right ltr:text-left">
                  <div className="font-semibold text-foreground">
                    {language === 'ar' ? 'مشروع جديد' : 'New Project'}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {language === 'ar' ? 'ابدأ مشروعاً جديداً' : 'Start a new project'}
                  </div>
                </div>
              </div>
            </Link>
          </Button>

          <Button
            variant="outline"
            size="lg"
            asChild
            className="h-auto py-6 justify-start hover-elevate"
            data-testid="button-quick-browse-services"
          >
            <Link href="/marketplace">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-blue-500" />
                </div>
                <div className="text-right rtl:text-right ltr:text-left">
                  <div className="font-semibold text-foreground">
                    {language === 'ar' ? 'تصفح الخدمات' : 'Browse Services'}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {language === 'ar' ? 'اكتشف خدمات جديدة' : 'Discover new services'}
                  </div>
                </div>
              </div>
            </Link>
          </Button>

          <Button
            variant="outline"
            size="lg"
            asChild
            className="h-auto py-6 justify-start hover-elevate"
            data-testid="button-quick-messages"
          >
            <Link href="/messages">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-green-500" />
                </div>
                <div className="text-right rtl:text-right ltr:text-left">
                  <div className="font-semibold text-foreground">
                    {language === 'ar' ? 'الرسائل' : 'Messages'}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {language === 'ar' ? 'تحقق من رسائلك' : 'Check your messages'}
                  </div>
                </div>
              </div>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
