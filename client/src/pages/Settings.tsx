import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { useMutation } from '@tanstack/react-query';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Mail, Briefcase, Globe, Save } from 'lucide-react';

export default function Settings() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();

  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [role, setRole] = useState(user?.role || 'developer');

  const updateProfileMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest('PATCH', '/api/profile', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/auth/user'] });
      toast({
        title: language === 'ar' ? 'تم الحفظ' : 'Saved',
        description: language === 'ar' ? 'تم حفظ إعداداتك بنجاح' : 'Your settings have been saved successfully',
      });
    },
    onError: (error) => {
      toast({
        title: language === 'ar' ? 'خطأ' : 'Error',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handleSave = () => {
    updateProfileMutation.mutate({
      firstName,
      lastName,
      bio,
      role,
    });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          {t('dashboard.settings')}
        </h1>
        <p className="text-muted-foreground text-lg">
          {language === 'ar'
            ? 'إدارة معلومات حسابك وتفضيلاتك'
            : 'Manage your account information and preferences'}
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile Picture */}
        <Card className="p-6">
          <h2 className="text-xl font-bold text-card-foreground mb-6">
            {language === 'ar' ? 'الصورة الشخصية' : 'Profile Picture'}
          </h2>
          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24 border-4 border-card-border">
              <AvatarImage src={user?.profileImageUrl || undefined} className="object-cover" />
              <AvatarFallback className="bg-primary/20 text-primary text-2xl font-bold">
                {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                {language === 'ar'
                  ? 'يتم تحديث الصورة الشخصية تلقائياً من حسابك'
                  : 'Profile picture is automatically synced from your account'}
              </p>
            </div>
          </div>
        </Card>

        {/* Personal Information */}
        <Card className="p-6">
          <h2 className="text-xl font-bold text-card-foreground mb-6 flex items-center gap-2">
            <User className="w-5 h-5" />
            {language === 'ar' ? 'المعلومات الشخصية' : 'Personal Information'}
          </h2>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">
                  {language === 'ar' ? 'الاسم الأول' : 'First Name'}
                </Label>
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder={language === 'ar' ? 'أدخل اسمك الأول' : 'Enter your first name'}
                  data-testid="input-first-name"
                />
              </div>

              <div>
                <Label htmlFor="lastName">
                  {language === 'ar' ? 'اسم العائلة' : 'Last Name'}
                </Label>
                <Input
                  id="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder={language === 'ar' ? 'أدخل اسم عائلتك' : 'Enter your last name'}
                  data-testid="input-last-name"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
              </Label>
              <Input
                id="email"
                value={user?.email || ''}
                disabled
                className="bg-muted"
                data-testid="input-email"
              />
              <p className="text-xs text-muted-foreground mt-1">
                {language === 'ar'
                  ? 'لا يمكن تغيير البريد الإلكتروني'
                  : 'Email cannot be changed'}
              </p>
            </div>

            <div>
              <Label htmlFor="role" className="flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                {language === 'ar' ? 'الدور' : 'Role'}
              </Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger data-testid="select-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="client">
                    {language === 'ar' ? 'صاحب مشروع' : 'Project Owner'}
                  </SelectItem>
                  <SelectItem value="developer">
                    {language === 'ar' ? 'مطور' : 'Developer'}
                  </SelectItem>
                  <SelectItem value="intermediary">
                    {language === 'ar' ? 'وسيط' : 'Intermediary'}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="bio">
                {language === 'ar' ? 'نبذة عنك' : 'Bio'}
              </Label>
              <Textarea
                id="bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder={language === 'ar'
                  ? 'اكتب نبذة مختصرة عنك وخبراتك...'
                  : 'Write a brief description about yourself and your expertise...'}
                rows={4}
                data-testid="textarea-bio"
              />
            </div>
          </div>
        </Card>

        {/* Language Preference */}
        <Card className="p-6">
          <h2 className="text-xl font-bold text-card-foreground mb-6 flex items-center gap-2">
            <Globe className="w-5 h-5" />
            {language === 'ar' ? 'تفضيلات اللغة' : 'Language Preference'}
          </h2>
          
          <div>
            <Label>{language === 'ar' ? 'اللغة الحالية' : 'Current Language'}</Label>
            <p className="text-sm text-muted-foreground mt-2">
              {language === 'ar' ? 'العربية (Arabic)' : 'English'}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {language === 'ar'
                ? 'يمكنك تبديل اللغة من خلال زر اللغة في الشريط الجانبي'
                : 'You can toggle the language using the language button in the sidebar'}
            </p>
          </div>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button
            onClick={handleSave}
            disabled={updateProfileMutation.isPending}
            size="lg"
            data-testid="button-save-settings"
          >
            <Save className="w-5 h-5 ltr:mr-2 rtl:ml-2" />
            {updateProfileMutation.isPending
              ? (language === 'ar' ? 'جاري الحفظ...' : 'Saving...')
              : (language === 'ar' ? 'حفظ التغييرات' : 'Save Changes')}
          </Button>
        </div>
      </div>
    </div>
  );
}
