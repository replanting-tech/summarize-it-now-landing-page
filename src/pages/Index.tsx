
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Chrome, Zap, Globe, Users, Star, ArrowRight, CheckCircle, Play, FileText, LogIn, Crown, Download, MessageSquare, XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

const Index = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Summarize It</span>
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <Button onClick={() => navigate('/dashboard')} className="flex items-center space-x-2">
                <span>Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button onClick={() => navigate('/auth')} variant="outline" className="flex items-center space-x-2">
                <LogIn className="w-4 h-4" />
                <span>Masuk</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-6">
            🚀 Freemium Model - Mulai Gratis!
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Ringkas Konten dalam
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"> Hitungan Detik</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Browser extension yang mengubah video YouTube dan artikel panjang menjadi ringkasan yang mudah dipahami. Mulai gratis, upgrade saat dibutuhkan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-6 flex items-center space-x-2">
              <Chrome className="w-5 h-5" />
              <span>Install Extension</span>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6" onClick={() => navigate('/auth')}>
              Mulai Gratis
            </Button>
          </div>
          <p className="text-sm text-gray-500 mt-4">✨ 3 ringkasan video gratis per hari • Tanpa kartu kredit</p>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pilih Paket yang Tepat
            </h2>
            <p className="text-lg text-gray-600">
              Mulai gratis, upgrade kapan saja tanpa komitmen
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-2xl">Gratis</CardTitle>
                <CardDescription>Mulai eksplorasi fitur dasar</CardDescription>
                <div className="text-3xl font-bold mt-4">Rp 0</div>
                <div className="text-gray-500">Selamanya</div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>3 ringkasan video per hari</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>Mode ringkasan dasar</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>Riwayat 7 hari</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <XCircle className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    <span className="text-gray-500">Ringkasan teks/PDF</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <XCircle className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    <span className="text-gray-500">Ekspor ke PDF/Notion</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <XCircle className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    <span className="text-gray-500">AI Chat</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-6" onClick={() => navigate('/auth')}>
                  Mulai Gratis
                </Button>
              </CardContent>
            </Card>

            {/* Premium Plan */}
            <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50 hover:border-purple-300 transition-colors relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1">
                  ⭐ Paling Populer
                </Badge>
              </div>
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Crown className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle className="text-2xl">Premium</CardTitle>
                <CardDescription>Akses penuh semua fitur canggih</CardDescription>
                <div className="text-3xl font-bold mt-4">Rp 39.000</div>
                <div className="text-gray-500">per bulan</div>
                <div className="text-sm text-green-600 mt-2">
                  Hemat 25% dengan paket tahunan (Rp 350.000/tahun)
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="font-medium">Ringkasan tanpa batas</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>Video, teks, dan PDF</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>Ekspor ke PDF/Notion/Docs</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>AI Chat dengan ringkasan</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>Personalisasi gaya ringkasan</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>Riwayat tanpa batas</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>Mode akademik/presentasi</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                    <span>Priority support</span>
                  </div>
                </div>
                <Button className="w-full mt-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                  Upgrade ke Premium
                </Button>
                <p className="text-xs text-center text-gray-500 mt-2">
                  Batalkan kapan saja • Garansi 30 hari
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Fitur Lengkap untuk Produktivitas
            </h2>
            <p className="text-lg text-gray-600">
              Semua yang Anda butuhkan untuk meringkas konten secara efisien
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Play className="w-6 h-6 text-red-600" />
                </div>
                <CardTitle>Ringkasan Video YouTube</CardTitle>
                <CardDescription>
                  Ekstrak poin penting dari video YouTube dalam hitungan detik
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>Ringkasan Teks & PDF</CardTitle>
                <CardDescription>
                  Proses artikel, dokumen, dan PDF untuk ringkasan yang akurat
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Download className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>Ekspor Multi-Format</CardTitle>
                <CardDescription>
                  Ekspor ringkasan ke PDF, Notion, Google Docs, dan format lainnya
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <MessageSquare className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle>AI Chat Interaktif</CardTitle>
                <CardDescription>
                  Tanya jawab dengan AI tentang ringkasan untuk pemahaman mendalam
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-yellow-600" />
                </div>
                <CardTitle>Mode Ringkasan</CardTitle>
                <CardDescription>
                  Akademik, presentasi, bullet point - pilih gaya sesuai kebutuhan
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-indigo-600" />
                </div>
                <CardTitle>Personalisasi</CardTitle>
                <CardDescription>
                  Sesuaikan gaya dan format ringkasan dengan preferensi Anda
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Mengapa Memilih Summarize It?
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Kami memahami betapa berharganya waktu Anda. Dengan teknologi AI terdepan 
            dan model freemium yang fleksibel, kami memberikan solusi terbaik untuk 
            meningkatkan produktivitas dalam mengonsumsi konten digital.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">5 Detik</div>
              <div className="text-gray-600">Rata-rata waktu ringkasan</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
              <div className="text-gray-600">Akurasi konten</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">Gratis</div>
              <div className="text-gray-600">Mulai tanpa biaya</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Mulai Ringkas Konten Hari Ini
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Bergabunglah dengan ribuan pengguna yang sudah merasakan manfaat Summarize It
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6 flex items-center space-x-2">
              <Chrome className="w-5 h-5" />
              <span>Install Extension</span>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-blue-600" onClick={() => navigate('/auth')}>
              Daftar Gratis Sekarang
            </Button>
          </div>
          <p className="text-sm opacity-75 mt-4">
            ✨ Mulai dengan 3 ringkasan gratis • Upgrade kapan saja
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Summarize It</span>
              </div>
              <p className="text-gray-400 mb-4">
                Browser extension untuk meringkas konten video dan artikel dengan teknologi AI. 
                Model freemium yang fleksibel untuk semua kebutuhan.
              </p>
              <div className="flex space-x-4">
                <Star className="w-5 h-5 text-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400" />
                <Star className="w-5 h-5 text-yellow-400" />
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Produk</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Chrome Extension</li>
                <li>Dashboard</li>
                <li>API</li>
                <li>Pricing</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Dukungan</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Bantuan</li>
                <li>Dokumentasi</li>
                <li>Kontak</li>
                <li>Status</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Summarize It. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
