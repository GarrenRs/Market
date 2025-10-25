
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Github, Mail, Globe } from 'lucide-react';

export default function Auth() {
  const { language, toggleLanguage } = useLanguage();
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string>('');

  const roles = {
    client: { ar: 'صاحب مشروع', en: 'Project Owner' },
    developer: { ar: 'مطور', en: 'Developer' },
    intermediary: { ar: 'وسيط', en: 'Intermediary' },
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Header */}
      <header className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary via-primary/80 to-primary/60 flex items-center justify-center">
            <span className="text-lg font-bold text-black">CX</span>
          </div>
          <span className="text-2xl font-bold text-white">CODEXX</span>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={toggleLanguage}
          className="border-primary/50 text-white hover:bg-primary/10"
        >
          <Globe className="w-4 h-4 ltr:mr-2 rtl:ml-2" />
          {language === 'ar' ? 'English' : 'عربي'}
        </Button>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-gray-900 border-gray-800">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl font-bold text-white">
              {language === 'ar' ? 'مرحباً بك' : 'Welcome'}
            </CardTitle>
            <CardDescription className="text-gray-400">
              {language === 'ar'
                ? 'سجل الدخول أو أنشئ حساباً جديداً للبدء'
                : 'Login or create a new account to get started'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-gray-800">
                <TabsTrigger value="login" className="data-[state=active]:bg-primary data-[state=active]:text-black">
                  {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
                </TabsTrigger>
                <TabsTrigger value="register" className="data-[state=active]:bg-primary data-[state=active]:text-black">
                  {language === 'ar' ? 'إنشاء حساب' : 'Register'}
                </TabsTrigger>
              </TabsList>

              {/* Login Tab */}
              <TabsContent value="login" className="space-y-4 mt-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email" className="text-white">
                      {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    </Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                      className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password" className="text-white">
                      {language === 'ar' ? 'كلمة المرور' : 'Password'}
                    </Label>
                    <Input
                      id="login-password"
                      type="password"
                      placeholder={language === 'ar' ? 'أدخل كلمة المرور' : 'Enter your password'}
                      className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                    />
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-black font-semibold" asChild>
                    <a href="/api/login">
                      {language === 'ar' ? 'تسجيل الدخول' : 'Login'}
                    </a>
                  </Button>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-gray-700" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-gray-900 px-2 text-gray-400">
                      {language === 'ar' ? 'أو' : 'or'}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button variant="outline" className="w-full border-gray-700 text-white hover:bg-gray-800" asChild>
                    <a href="/api/login">
                      <Mail className="w-4 h-4 ltr:mr-2 rtl:ml-2" />
                      {language === 'ar' ? 'تسجيل الدخول عبر Replit' : 'Login with Replit'}
                    </a>
                  </Button>
                </div>
              </TabsContent>

              {/* Register Tab */}
              <TabsContent value="register" className="space-y-4 mt-4">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="first-name" className="text-white">
                        {language === 'ar' ? 'الاسم الأول' : 'First Name'}
                      </Label>
                      <Input
                        id="first-name"
                        placeholder={language === 'ar' ? 'الاسم' : 'Name'}
                        className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="last-name" className="text-white">
                        {language === 'ar' ? 'اسم العائلة' : 'Last Name'}
                      </Label>
                      <Input
                        id="last-name"
                        placeholder={language === 'ar' ? 'العائلة' : 'Surname'}
                        className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-email" className="text-white">
                      {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    </Label>
                    <Input
                      id="register-email"
                      type="email"
                      placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                      className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-white">
                      {language === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder={language === 'ar' ? '+966 5x xxx xxxx' : '+1 xxx xxx xxxx'}
                      className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role" className="text-white">
                      {language === 'ar' ? 'نوع الحساب' : 'Account Type'}
                    </Label>
                    <Select value={selectedRole} onValueChange={setSelectedRole}>
                      <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                        <SelectValue placeholder={language === 'ar' ? 'اختر نوع حسابك' : 'Select account type'} />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        {Object.entries(roles).map(([key, value]) => (
                          <SelectItem key={key} value={key} className="text-white hover:bg-gray-700">
                            {value[language]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-password" className="text-white">
                      {language === 'ar' ? 'كلمة المرور' : 'Password'}
                    </Label>
                    <Input
                      id="register-password"
                      type="password"
                      placeholder={language === 'ar' ? 'أنشئ كلمة مرور قوية' : 'Create a strong password'}
                      className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                    />
                  </div>

                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <Checkbox
                      id="terms"
                      checked={acceptedTerms}
                      onCheckedChange={(checked) => setAcceptedTerms(checked as boolean)}
                      className="border-gray-700 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    />
                    <label
                      htmlFor="terms"
                      className="text-sm text-gray-400 cursor-pointer"
                    >
                      {language === 'ar'
                        ? 'أوافق على الشروط والأحكام وسياسة الخصوصية'
                        : 'I accept the terms and conditions and privacy policy'}
                    </label>
                  </div>

                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-black font-semibold"
                    disabled={!acceptedTerms || !selectedRole}
                    asChild
                  >
                    <a href="/api/login">
                      {language === 'ar' ? 'إنشاء حساب' : 'Create Account'}
                    </a>
                  </Button>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-gray-700" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-gray-900 px-2 text-gray-400">
                      {language === 'ar' ? 'أو' : 'or'}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button variant="outline" className="w-full border-gray-700 text-white hover:bg-gray-800" asChild>
                    <a href="/api/login">
                      <Mail className="w-4 h-4 ltr:mr-2 rtl:ml-2" />
                      {language === 'ar' ? 'التسجيل عبر Replit' : 'Register with Replit'}
                    </a>
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="p-4 text-center text-gray-500 text-sm">
        <p>
          {language === 'ar'
            ? '© 2024 CODEXX. جميع الحقوق محفوظة.'
            : '© 2024 CODEXX. All rights reserved.'}
        </p>
      </footer>
    </div>
  );
}
