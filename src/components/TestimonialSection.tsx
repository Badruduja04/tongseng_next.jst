import Link from "next/link";

interface Testimonial {
  id: number;
  name: string;
  quote: string;
  avatar?: string;
}

interface CTAButton {
  id: number;
  text: string;
  link: string;
  color: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "SAINEM WIYONO",
    quote: "Sangat membantu.. malam2 butuh obat, gak perlu keluar rumah"
  },
  {
    id: 2,
    name: "LINTANG ANINDHITYA INDRASWARI",
    quote: "Sangat Helpful!!! Terima kasih yaa, sangat menghemat waktu dan respon dokternya juga baik. resep obatnya juga manjur sekalii. thank u ya 🥰 semoga kedepannya tambah keren lagi."
  },
  {
    id: 3,
    name: "AHKBAR FELAYATI",
    quote: "Menggunakan TongsengCare untuk pemanggilan Home Service kesehatan. Sangat memuaskan, walau di proses perlu perubahan jasa medis, tetap dilayani dengan cepat, dan proses refund mudah & cepat. Semoga bisa dipertahankan 🥰"
  },
  {
    id: 4,
    name: "IZZA AFKARINA MUDMAINAH",
    quote: "Hallo, terimakasih TongsengCare sejak pertama konsultasi hingga saat ini kulitku sudah banyak mengalami perubahan. Jerawat dan bekasnya semakin membaik berkat saran dokter-dokter TongsengCare. Jujur baru kali ini bisa konsultasi dengan dokter kulit secara leluasa dan terbuka, semua pertanyaan tentang jerawatku dijawab secara gamblang."
  }
];

const ctaButtons: CTAButton[] = [
  {
    id: 1,
    text: "Beli Obat",
    link: "/pharmacy",
    color: "from-pink-500 to-purple-600"
  },
  {
    id: 2,
    text: "Chat dengan Dokter",
    link: "/doctors",
    color: "from-purple-500 to-indigo-600"
  },
  {
    id: 3,
    text: "Pesan Tes Lab",
    link: "/lab",
    color: "from-indigo-500 to-blue-600"
  },
  {
    id: 4,
    text: "Dapatkan Solusi Kulit",
    link: "/skincare",
    color: "from-blue-500 to-cyan-600"
  }
];

export default function TestimonialSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-white via-lilac-50 to-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Kata Mereka tentang TongsengCare
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Pengalaman nyata dari ribuan pasien yang telah mempercayakan kesehatan mereka kepada kami
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-purple-200 transition-all duration-300 border border-purple-100 hover:border-purple-300"
            >
              <div className="flex items-start space-x-4">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <blockquote className="text-gray-600 text-sm leading-relaxed mb-4">
                    "{testimonial.quote}"
                  </blockquote>
                  <cite className="text-purple-600 font-semibold text-sm not-italic">
                    {testimonial.name}
                  </cite>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {ctaButtons.map((button) => (
            <Link
              key={button.id}
              href={button.link}
              className={`bg-gradient-to-r ${button.color} hover:shadow-lg text-white py-4 px-6 rounded-xl font-semibold text-center transition-all duration-300 transform hover:scale-105 border-2 border-transparent hover:border-white/20`}
            >
              {button.text}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
