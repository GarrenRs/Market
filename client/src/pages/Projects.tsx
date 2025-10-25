import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import {
  Briefcase,
  Calendar,
  DollarSign,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import { Link } from 'wouter';
import type { Project } from '@shared/schema';

export default function Projects() {
  const { t } = useTranslation();
  const { language } = useLanguage();

  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ['/api/projects'],
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'active':
        return <Clock className="w-5 h-5 text-primary" />;
      default:
        return <AlertCircle className="w-5 h-5 text-blue-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'cancelled':
        return 'bg-red-500/10 text-red-600 border-red-500/20';
      case 'active':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'disputed':
        return 'bg-orange-500/10 text-orange-600 border-orange-500/20';
      default:
        return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            {t('dashboard.my_projects')}
          </h1>
          <p className="text-muted-foreground text-lg">
            {language === 'ar'
              ? 'تتبع وإدارة جميع مشاريعك الحالية والسابقة'
              : 'Track and manage all your current and past projects'}
          </p>
        </div>
        <Button asChild data-testid="button-new-project">
          <Link href="/projects/new">
            {language === 'ar' ? 'مشروع جديد' : 'New Project'}
          </Link>
        </Button>
      </div>

      {/* Projects List */}
      {isLoading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="p-6">
              <div className="flex items-start gap-4">
                <Skeleton className="h-16 w-16 rounded-lg" />
                <div className="flex-1 space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <div className="flex gap-4">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : projects && projects.length > 0 ? (
        <div className="space-y-4">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="p-6 hover-elevate transition-all duration-200"
              data-testid={`project-card-${project.id}`}
            >
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Project Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                    <Briefcase className="w-8 h-8 text-primary" />
                  </div>
                </div>

                {/* Project Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold text-card-foreground mb-2">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                    <Badge
                      className={`${getStatusColor(project.status)} flex items-center gap-1 flex-shrink-0`}
                      data-testid={`status-${project.id}`}
                    >
                      {getStatusIcon(project.status)}
                      {t(`status.${project.status}`)}
                    </Badge>
                  </div>

                  {/* Project Metadata */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {language === 'ar' ? 'المبلغ الإجمالي:' : 'Total Amount:'}
                      </span>
                      <span className="font-semibold text-primary">
                        ${project.totalAmount}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {language === 'ar' ? 'المبلغ المحتجز:' : 'Escrow Amount:'}
                      </span>
                      <span className="font-semibold text-green-600">
                        ${project.escrowAmount}
                      </span>
                    </div>

                    {project.startDate && (
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">
                          {language === 'ar' ? 'تاريخ البدء:' : 'Start Date:'}
                        </span>
                        <span className="font-medium text-card-foreground">
                          {new Date(project.startDate).toLocaleDateString(language)}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      data-testid={`button-view-${project.id}`}
                    >
                      <Link href={`/projects/${project.id}`}>
                        {language === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      data-testid={`button-messages-${project.id}`}
                    >
                      <Link href={`/messages?project=${project.id}`}>
                        {language === 'ar' ? 'المحادثة' : 'Messages'}
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <Briefcase className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h3 className="text-xl font-semibold text-foreground mb-2">
            {language === 'ar' ? 'لا توجد مشاريع بعد' : 'No projects yet'}
          </h3>
          <p className="text-muted-foreground mb-6">
            {language === 'ar'
              ? 'ابدأ مشروعك الأول اليوم واستفد من شبكتنا العالمية من المطورين'
              : 'Start your first project today and leverage our global network of developers'}
          </p>
          <Button asChild data-testid="button-start-first-project">
            <Link href="/marketplace">
              {language === 'ar' ? 'تصفح الخدمات' : 'Browse Services'}
            </Link>
          </Button>
        </Card>
      )}
    </div>
  );
}
