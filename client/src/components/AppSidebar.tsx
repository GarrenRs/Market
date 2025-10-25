import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import {
  Home,
  ShoppingBag,
  Briefcase,
  DollarSign,
  MessageSquare,
  Settings,
  LogOut,
  User,
  Globe,
} from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export function AppSidebar() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [location] = useLocation();
  const { language, toggleLanguage } = useLanguage();

  const menuItems = [
    {
      title: t('nav.home'),
      url: '/',
      icon: Home,
      testId: 'link-nav-home',
    },
    {
      title: t('nav.marketplace'),
      url: '/marketplace',
      icon: ShoppingBag,
      testId: 'link-nav-marketplace',
    },
    {
      title: t('nav.projects'),
      url: '/projects',
      icon: Briefcase,
      testId: 'link-nav-projects',
    },
    {
      title: t('nav.transactions'),
      url: '/transactions',
      icon: DollarSign,
      testId: 'link-nav-transactions',
    },
    {
      title: t('nav.messages'),
      url: '/messages',
      icon: MessageSquare,
      testId: 'link-nav-messages',
    },
    {
      title: t('nav.settings'),
      url: '/settings',
      icon: Settings,
      testId: 'link-nav-settings',
    },
  ];

  const getRoleBadgeText = (role: string | null | undefined) => {
    if (!role) return language === 'ar' ? 'مطور' : 'Developer';
    const roles: Record<string, { ar: string; en: string }> = {
      client: { ar: 'صاحب مشروع', en: 'Client' },
      developer: { ar: 'مطور', en: 'Developer' },
      intermediary: { ar: 'وسيط', en: 'Intermediary' },
    };
    return roles[role]?.[language] || role;
  };

  return (
    <Sidebar className="border-sidebar-border" data-testid="app-sidebar">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary via-primary/80 to-primary/60 flex items-center justify-center flex-shrink-0">
            <span className="text-lg font-bold text-black">CX</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-lg font-bold text-sidebar-foreground truncate">CODEXX</div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="p-4">
        {/* User Profile Card */}
        <div className="mb-6 p-4 rounded-lg bg-sidebar-accent border border-sidebar-border">
          <div className="flex items-center gap-3 mb-3">
            <Avatar className="h-12 w-12 border-2 border-primary">
              <AvatarImage src={user?.profileImageUrl || undefined} className="object-cover" />
              <AvatarFallback className="bg-primary/20 text-primary font-semibold">
                {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sidebar-foreground truncate" data-testid="user-name">
                {user?.firstName && user?.lastName
                  ? `${user.firstName} ${user.lastName}`
                  : user?.email || (language === 'ar' ? 'مستخدم' : 'User')}
              </div>
              <div className="text-xs text-muted-foreground" data-testid="user-role">
                {getRoleBadgeText(user?.role)}
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {language === 'ar' ? 'التقييم' : 'Rating'}
            </span>
            <div className="flex items-center gap-1">
              <span className="text-primary font-semibold" data-testid="user-rating">
                {user?.rating || '0.00'}
              </span>
              <span className="text-muted-foreground">/ 5.0</span>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-muted-foreground text-xs uppercase tracking-wider mb-2">
            {language === 'ar' ? 'القائمة الرئيسية' : 'Main Menu'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.url;
                
                return (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton
                      asChild
                      className={`
                        ${isActive ? 'bg-sidebar-accent border-r-4 ltr:border-r-4 ltr:border-l-0 rtl:border-l-4 rtl:border-r-0 border-primary' : ''}
                        hover-elevate active-elevate-2
                      `}
                      data-testid={item.testId}
                    >
                      <Link href={item.url}>
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="space-y-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            className="w-full justify-start border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent"
            data-testid="button-sidebar-language-toggle"
          >
            <Globe className="w-4 h-4 ltr:mr-2 rtl:ml-2" />
            {language === 'ar' ? 'English' : 'عربي'}
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            asChild
            className="w-full justify-start border-red-500/50 text-red-500 hover:bg-red-500/10"
            data-testid="button-logout"
          >
            <a href="/api/logout">
              <LogOut className="w-4 h-4 ltr:mr-2 rtl:ml-2" />
              {t('nav.logout')}
            </a>
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
