import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { LogOut, User, Crown, Calendar, CheckCircle, XCircle, Star, Zap } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

interface Subscription {
  id: string;
  status: string;
  plan_id: string | null;
  current_period_start: string | null;
  current_period_end: string | null;
  trial_end: string | null;
  created_at: string;
}

export default function Dashboard() {
  const { user, loading, signOut } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loadingData, setLoadingData] = useState(true);
  const [dailyUsage, setDailyUsage] = useState({
    videoSummaries: 2,
    textSummaries: 0,
    remainingFree: 1
  });

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
      return;
    }

    if (user) {
      loadUserData();
    }
  }, [user, loading, navigate]);

  const loadUserData = async () => {
    try {
      // Load profile
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user?.id)
        .single();

      if (profileError) {
        console.error('Error loading profile:', profileError);
      } else {
        setProfile(profileData);
      }

      // Load subscription
      const { data: subscriptionData, error: subscriptionError } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (subscriptionError) {
        console.error('Error loading subscription:', subscriptionError);
      } else {
        setSubscription(subscriptionData);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
      toast({
        title: "Error",
        description: "Gagal memuat data pengguna",
        variant: "destructive"
      });
    } finally {
      setLoadingData(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { label: 'Premium Aktif', variant: 'default' as const },
      trialing: { label: 'Trial Premium', variant: 'secondary' as const },
      inactive: { label: 'Gratis', variant: 'outline' as const },
      canceled: { label: 'Dibatalkan', variant: 'destructive' as const },
      past_due: { label: 'Jatuh Tempo', variant: 'destructive' as const },
    };
    
    return statusConfig[status as keyof typeof statusConfig] || 
           { label: 'Gratis', variant: 'outline' as const };
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Tidak ada data';
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const isPremium = subscription?.status === 'active' || subscription?.status === 'trialing';

  if (loading || loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">{t('dashboard.title')}</h1>
              {isPremium && (
                <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                  <Crown className="w-3 h-3 mr-1" />
                  Premium
                </Badge>
              )}
            </div>
            <div className="flex items-center space-x-4">
              <LanguageSwitcher />
              <Button variant="outline" onClick={signOut} className="flex items-center space-x-2">
                <LogOut className="w-4 h-4" />
                <span>{t('dashboard.logout')}</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Profile Card */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>{t('dashboard.profile.title')}</span>
                </CardTitle>
                <CardDescription>
                  {t('dashboard.profile.subtitle')}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={profile?.avatar_url || ''} />
                    <AvatarFallback className="text-lg">
                      {profile?.full_name?.charAt(0) || profile?.email?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-semibold">
                      {profile?.full_name || t('dashboard.profile.newUser')}
                    </h3>
                    <p className="text-gray-600">{profile?.email}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">{t('dashboard.profile.email')}</label>
                    <p className="text-gray-900">{profile?.email}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">{t('dashboard.profile.joined')}</label>
                    <p className="text-gray-900">{formatDate(profile?.created_at || '')}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Subscription Card */}
          <div>
            <Card className={isPremium ? 'border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50' : ''}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Crown className="w-5 h-5" />
                  <span>{t('dashboard.subscription.title')}</span>
                </CardTitle>
                <CardDescription>
                  {isPremium ? t('dashboard.subscription.premiumDesc') : t('dashboard.subscription.upgradeDesc')}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {subscription && isPremium ? (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{t('dashboard.subscription.status')}</span>
                      <Badge variant={getStatusBadge(subscription.status).variant}>
                        {getStatusBadge(subscription.status).label}
                      </Badge>
                    </div>
                    
                    {subscription.current_period_end && (
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-sm font-medium">{t('dashboard.subscription.expires')}</span>
                        </div>
                        <p className="text-sm text-gray-600 ml-6">
                          {formatDate(subscription.current_period_end)}
                        </p>
                      </div>
                    )}
                    
                    <Button variant="outline" className="w-full">
                      {t('dashboard.subscription.manage')}
                    </Button>
                  </>
                ) : (
                  <div className="text-center py-6">
                    <Crown className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 mb-2">{t('dashboard.subscription.free')}</p>
                    <p className="text-sm text-gray-400 mb-4">{t('dashboard.subscription.dailyLimit')}</p>
                    <div className="space-y-2 mb-4">
                      <p className="text-xs text-gray-500">{t('dashboard.subscription.upgradeText')}</p>
                      <div className="text-center">
                        <span className="text-lg font-bold text-blue-600">{t('dashboard.subscription.monthlyPrice')}</span>
                        <span className="text-sm text-gray-500">{t('dashboard.subscription.per')}</span>
                      </div>
                      <p className="text-xs text-green-600">{t('dashboard.subscription.yearlyDiscount')}</p>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                      {t('dashboard.subscription.upgradeButton')}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Usage Stats */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>{t('dashboard.usage.title')}</CardTitle>
              <CardDescription>
                {isPremium ? t('dashboard.usage.unlimitedAccess') : t('dashboard.usage.dailyLimit')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {isPremium ? '∞' : `${dailyUsage.videoSummaries}`}
                  </div>
                  <div className="text-sm text-gray-500">{t('dashboard.usage.videoSummaries')}</div>
                  {!isPremium && (
                    <div className="text-xs text-gray-400 mt-1">
                      {t('dashboard.usage.remaining')}: {dailyUsage.remainingFree}
                    </div>
                  )}
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {isPremium ? '∞' : '0'}
                  </div>
                  <div className="text-sm text-gray-500">{t('dashboard.usage.textSummaries')}</div>
                  {!isPremium && (
                    <Badge variant="secondary" className="text-xs mt-1">{t('dashboard.usage.premium')}</Badge>
                  )}
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {isPremium ? '∞' : '0'}
                  </div>
                  <div className="text-sm text-gray-500">{t('dashboard.usage.aiChat')}</div>
                  {!isPremium && (
                    <Badge variant="secondary" className="text-xs mt-1">{t('dashboard.usage.premium')}</Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features Comparison */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>{t('dashboard.features.title')}</CardTitle>
              <CardDescription>
                {t('dashboard.features.subtitle')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Free Features */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 flex items-center">
                    <Zap className="w-4 h-4 mr-2" />
                    {t('dashboard.features.freePlan')}
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">3 ringkasan video/hari</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <XCircle className="w-4 h-4 text-red-500" />
                      <span className="text-sm text-gray-500">Ringkasan teks/PDF</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <XCircle className="w-4 h-4 text-red-500" />
                      <span className="text-sm text-gray-500">Ekspor ke PDF/Notion</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <XCircle className="w-4 h-4 text-red-500" />
                      <span className="text-sm text-gray-500">Tanya AI tentang ringkasan</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Riwayat 7 hari</span>
                    </div>
                  </div>
                </div>

                {/* Premium Features */}
                <div className="space-y-4 p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border border-purple-200">
                  <h3 className="font-semibold text-gray-900 flex items-center">
                    <Crown className="w-4 h-4 mr-2 text-purple-600" />
                    {t('dashboard.features.premiumPlan')}
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Ringkasan tanpa batas</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Video, teks, dan PDF</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Ekspor ke PDF/Notion/Docs</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">AI Chat dengan ringkasan</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Riwayat tanpa batas</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Mode akademik/presentasi</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Personalisasi gaya</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm">Priority support</span>
                    </div>
                  </div>
                  {!isPremium && (
                    <Button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                      {t('dashboard.features.upgradeNow')}
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
