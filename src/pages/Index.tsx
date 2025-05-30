
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Youtube, FileText, Chrome, Users, Globe, Zap, Clock, Star } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Summarize It
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost">Features</Button>
            <Button variant="ghost">Pricing</Button>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              Get Extension
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge className="mb-6 bg-blue-100 text-blue-700 hover:bg-blue-200">
            🚀 MVP Ready - Browser Extension
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Ringkas Konten dalam <span className="text-orange-500">Sekali Klik</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Browser extension yang mengubah video YouTube dan artikel panjang menjadi ringkasan yang mudah dipahami. 
            Hemat waktu, tingkatkan produktivitas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8">
              <Chrome className="w-5 h-5 mr-2" />
              Install Chrome Extension
            </Button>
            <Button size="lg" variant="outline" className="border-2">
              <Youtube className="w-5 h-5 mr-2" />
              Lihat Demo
            </Button>
          </div>
          <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-500 mr-1" />
              <span>3 Ringkasan Gratis/Hari</span>
            </div>
            <div className="flex items-center">
              <Globe className="w-4 h-4 text-green-500 mr-1" />
              <span>Indonesia & English</span>
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 text-blue-500 mr-1" />
              <span>Login via Google</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Fitur Utama MVP</h2>
            <p className="text-xl text-gray-600">Solusi ringkasan konten yang powerful dan mudah digunakan</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-all duration-300 border-2 hover:border-blue-200">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Youtube className="w-6 h-6 text-red-600" />
                </div>
                <CardTitle>Ringkasan Video YouTube</CardTitle>
                <CardDescription>
                  Masukkan URL YouTube atau gunakan langsung dari halaman video untuk mendapatkan ringkasan instan
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-2 hover:border-purple-200">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle>Ringkasan Artikel</CardTitle>
                <CardDescription>
                  Highlight teks atau input artikel untuk mendapatkan ringkasan yang mudah dipahami
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-2 hover:border-green-200">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Chrome className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>Plugin Chrome Minimal</CardTitle>
                <CardDescription>
                  UI sederhana dengan tombol "Ringkas" di toolbar atau langsung di halaman web
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-2 hover:border-orange-200">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle>Mode Ringkasan Fleksibel</CardTitle>
                <CardDescription>
                  Pilih mode singkat (1 paragraf) atau lengkap (1 halaman) sesuai kebutuhan Anda
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-2 hover:border-blue-200">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>Multi-Bahasa</CardTitle>
                <CardDescription>
                  Mendukung Bahasa Indonesia dan English untuk jangkauan pengguna yang lebih luas
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-2 hover:border-indigo-200">
              <CardHeader>
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-indigo-600" />
                </div>
                <CardTitle>Dashboard Pengguna</CardTitle>
                <CardDescription>
                  Login via Google dan akses dashboard sederhana untuk melihat riwayat ringkasan
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-4">Model Freemium</h2>
          <p className="text-xl text-gray-600 mb-12">Mulai gratis, upgrade sesuai kebutuhan</p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Free Plan</CardTitle>
                <div className="text-4xl font-bold text-blue-600 mt-4">Gratis</div>
                <CardDescription>Perfect untuk memulai</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span>3 ringkasan gratis per hari</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span>Mode singkat & lengkap</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span>Bahasa Indonesia & English</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span>Riwayat 7 hari terakhir</span>
                </div>
                <Button className="w-full mt-6" variant="outline">
                  Mulai Gratis
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-200 hover:shadow-xl transition-all duration-300 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-purple-600 to-pink-600">Coming Soon</Badge>
              </div>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Pro Plan</CardTitle>
                <div className="text-4xl font-bold text-purple-600 mt-4">Rp 49K<span className="text-sm text-gray-500">/bulan</span></div>
                <CardDescription>Untuk pengguna power user</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span>Ringkasan unlimited</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span>Prioritas processing</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span>Export ke PDF/Word</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span>Riwayat unlimited</span>
                </div>
                <Button className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                  Notify Me
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-8">Tentang Summarize It</h2>
          <div className="prose prose-lg mx-auto text-gray-600">
            <p className="text-xl leading-relaxed mb-6">
              Di era informasi yang berlebihan, Summarize It hadir sebagai solusi untuk membantu Anda menghemat waktu 
              dan meningkatkan produktivitas. Dengan teknologi AI terdepan, kami mengubah konten panjang menjadi 
              ringkasan yang mudah dipahami.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              MVP kami fokus pada validasi pasar dan pengumpulan feedback dari pengguna early adopter. 
              Kami berkomitmen untuk terus mengembangkan fitur berdasarkan kebutuhan nyata pengguna.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">🎯</div>
                <h3 className="font-semibold mb-2">Fokus MVP</h3>
                <p className="text-sm">Peluncuran cepat dengan fitur inti yang solid</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">🔬</div>
                <h3 className="font-semibold mb-2">Validasi Pasar</h3>
                <p className="text-sm">Mengumpulkan feedback untuk iterasi produk</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">🚀</div>
                <h3 className="font-semibold mb-2">Growth Ready</h3>
                <p className="text-sm">Infrastruktur yang siap untuk scale up</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Siap Menghemat Waktu Anda?</h2>
          <p className="text-xl mb-8 opacity-90">
            Bergabunglah dengan early adopters dan rasakan kemudahan meringkas konten dalam sekali klik
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8">
              <Chrome className="w-5 h-5 mr-2" />
              Install Extension Sekarang
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8">
              Pelajari Lebih Lanjut
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-900 text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Summarize It</span>
              </div>
              <p className="text-gray-400">
                Browser extension untuk meringkas konten dengan AI
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Features</li>
                <li>Pricing</li>
                <li>Changelog</li>
                <li>Roadmap</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Documentation</li>
                <li>Contact Us</li>
                <li>Bug Report</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>About</li>
                <li>Blog</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Summarize It. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
