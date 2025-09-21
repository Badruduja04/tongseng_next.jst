import Link from "next/link";
import ImageSlider from "@/components/ImageSlider";
import SpecialistSection from "@/components/SpecialistSection";
import PharmacySection from "@/components/PharmacySection";
import TestimonialSection from "@/components/TestimonialSection";

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-white via-lilac-50 to-purple-100 min-h-screen">
      {/* Image Slider Section */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ImageSlider />
        </div>
      </section>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-200 via-lilac-300 to-purple-400 text-gray-800 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200/30 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Kesehatan Anda, 
                <span className="text-purple-600"> Prioritas Kami</span>
              </h1>
              <p className="text-xl mb-8 text-gray-700">
                Akses layanan kesehatan berkualitas tinggi dengan teknologi modern. 
                Konsultasi dengan dokter terbaik, beli obat online, dan kelola kesehatan Anda di satu tempat.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/appointment" 
                  className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-center"
                >
                  Buat Janji Temu
                </Link>
                <Link 
                  href="/doctors" 
                  className="border-2 border-purple-500 text-purple-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-purple-500 hover:text-white transition-all duration-300 text-center"
                >
                  Lihat Dokter
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold mb-2">500+</div>
                    <div className="text-sm">Dokter Spesialis</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold mb-2">50K+</div>
                    <div className="text-sm">Pasien Puas</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold mb-2">24/7</div>
                    <div className="text-sm">Layanan Darurat</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold mb-2">100+</div>
                    <div className="text-sm">Kota Tersedia</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-white via-lilac-50 to-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Layanan Kesehatan Terlengkap
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dari konsultasi dokter hingga pembelian obat, kami menyediakan semua yang Anda butuhkan untuk menjaga kesehatan dengan teknologi modern
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-purple-200 transition-all duration-300 border border-purple-100 hover:border-purple-300 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Konsultasi Dokter</h3>
              <p className="text-gray-600 mb-4">Konsultasi online dengan dokter spesialis berpengalaman</p>
              <Link href="/doctors" className="text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                Konsultasi Sekarang →
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-purple-200 transition-all duration-300 border border-purple-100 hover:border-purple-300 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Buat Janji Temu</h3>
              <p className="text-gray-600 mb-4">Jadwalkan pertemuan langsung dengan dokter pilihan Anda</p>
              <Link href="/appointment" className="text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                Buat Janji →
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-purple-200 transition-all duration-300 border border-purple-100 hover:border-purple-300 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Apotek Online</h3>
              <p className="text-gray-600 mb-4">Beli obat dan produk kesehatan dengan mudah dan aman</p>
              <Link href="/pharmacy" className="text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                Belanja Sekarang →
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-purple-200 transition-all duration-300 border border-purple-100 hover:border-purple-300 hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-700 to-purple-900 rounded-lg flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Layanan Darurat</h3>
              <p className="text-gray-600 mb-4">Ambulans 24/7 siap melayani kebutuhan darurat Anda</p>
              <Link href="/emergency" className="text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                Hubungi Sekarang →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Specialist Section */}
      <SpecialistSection />

      {/* Pharmacy Section */}
      <PharmacySection />

      {/* Testimonial Section */}
      <TestimonialSection />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-400 via-lilac-500 to-purple-600 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-white/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-white/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Siap Memulai Perjalanan Kesehatan Anda?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan pasien yang telah mempercayakan kesehatan mereka kepada TongsengCare
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/register" 
              className="bg-white text-purple-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Daftar Sekarang
            </Link>
            <Link 
              href="/contact" 
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-purple-600 transition-all duration-300"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
