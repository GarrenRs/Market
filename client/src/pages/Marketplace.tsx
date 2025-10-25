import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/contexts/LanguageContext';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Star, Clock, Filter } from 'lucide-react';
import { Link } from 'wouter';
import type { Service } from '@shared/schema';

export default function Marketplace() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('rating');

  const { data: services, isLoading } = useQuery<Service[]>({
    queryKey: ['/api/services', { category: category !== 'all' ? category : undefined }],
  });

  const categories = [
    { value: 'all', label: t('marketplace.all_categories') },
    { value: 'development', label: t('category.development') },
    { value: 'marketing', label: t('category.marketing') },
    { value: 'education', label: t('category.education') },
    { value: 'management', label: t('category.management') },
    { value: 'ai', label: t('category.ai') },
  ];

  const filteredServices = services?.filter((service) => {
    const matchesSearch = searchQuery === '' ||
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const sortedServices = filteredServices?.sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return Number(b.rating) - Number(a.rating);
      case 'price_low':
        return Number(a.price) - Number(b.price);
      case 'price_high':
        return Number(b.price) - Number(a.price);
      case 'recent':
        return new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime();
      default:
        return 0;
    }
  });

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          {t('marketplace.title')}
        </h1>
        <p className="text-muted-foreground text-lg">
          {language === 'ar' 
            ? 'اكتشف أفضل الخدمات الرقمية من مطورين موثوقين حول العالم'
            : 'Discover the best digital services from trusted developers worldwide'}
        </p>
      </div>

      {/* Filters */}
      <Card className="p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative md:col-span-1">
            <Search className="absolute right-3 rtl:right-auto rtl:left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder={language === 'ar' ? 'ابحث عن خدمة...' : 'Search for a service...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10 rtl:pr-3 rtl:pl-10"
              data-testid="input-search"
            />
          </div>

          {/* Category Filter */}
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger data-testid="select-category">
              <SelectValue placeholder={t('marketplace.category')} />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Sort By */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger data-testid="select-sort">
              <SelectValue placeholder={t('marketplace.sort_by')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rating">
                {language === 'ar' ? 'الأعلى تقييماً' : 'Highest Rated'}
              </SelectItem>
              <SelectItem value="price_low">
                {language === 'ar' ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}
              </SelectItem>
              <SelectItem value="price_high">
                {language === 'ar' ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}
              </SelectItem>
              <SelectItem value="recent">
                {language === 'ar' ? 'الأحدث' : 'Most Recent'}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Services Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="p-6">
              <Skeleton className="h-40 w-full rounded-lg mb-4" />
              <Skeleton className="h-6 w-3/4 mb-2" />
              <Skeleton className="h-4 w-full mb-4" />
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-6 w-16" />
              </div>
            </Card>
          ))}
        </div>
      ) : sortedServices && sortedServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedServices.map((service) => (
            <Card
              key={service.id}
              className="group overflow-hidden hover-elevate transition-all duration-200"
              data-testid={`service-card-${service.id}`}
            >
              {/* Service Image */}
              <div className="relative h-48 bg-gradient-to-br from-primary/20 via-primary/10 to-primary/5 overflow-hidden">
                {service.imageUrl ? (
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-6xl">
                    {service.category === 'development' && '💻'}
                    {service.category === 'marketing' && '📱'}
                    {service.category === 'education' && '📚'}
                    {service.category === 'management' && '📊'}
                    {service.category === 'ai' && '🤖'}
                  </div>
                )}
                {Number(service.rating) >= 4.5 && (
                  <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 bg-primary text-black text-xs font-semibold px-3 py-1 rounded-full">
                    {language === 'ar' ? 'مميز' : 'Featured'}
                  </div>
                )}
              </div>

              {/* Service Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-card-foreground mb-1 line-clamp-1">
                      {language === 'ar' ? service.title : service.titleEn || service.title}
                    </h3>
                    <p className="text-sm text-primary font-medium">
                      {t(`category.${service.category}`)}
                    </p>
                  </div>
                </div>

                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {language === 'ar' ? service.description : service.descriptionEn || service.description}
                </p>

                {/* Rating and Reviews */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span className="font-semibold text-sm text-card-foreground">
                      {service.rating || '0.0'}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    ({service.reviewCount || 0} {language === 'ar' ? 'تقييم' : 'reviews'})
                  </span>
                </div>

                {/* Price and Duration */}
                <div className="flex items-center justify-between pt-4 border-t border-card-border">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{service.duration} {language === 'ar' ? 'يوم' : 'days'}</span>
                  </div>
                  <div className="text-2xl font-bold text-primary">
                    ${service.price}
                  </div>
                </div>

                {/* Action Button */}
                <Button
                  className="w-full mt-4"
                  asChild
                  data-testid={`button-view-service-${service.id}`}
                >
                  <Link href={`/services/${service.id}`}>
                    {language === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <Filter className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h3 className="text-xl font-semibold text-foreground mb-2">
            {language === 'ar' ? 'لم يتم العثور على خدمات' : 'No services found'}
          </h3>
          <p className="text-muted-foreground mb-6">
            {language === 'ar'
              ? 'جرب تعديل معايير البحث أو التصفية'
              : 'Try adjusting your search or filter criteria'}
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchQuery('');
              setCategory('all');
            }}
            data-testid="button-clear-filters"
          >
            {language === 'ar' ? 'مسح الفلاتر' : 'Clear Filters'}
          </Button>
        </Card>
      )}
    </div>
  );
}
