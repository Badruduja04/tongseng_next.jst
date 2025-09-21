import Link from "next/link";

interface Specialist {
  id: number;
  name: string;
  icon: string;
  link: string;
}

const specialists: Specialist[] = [
  {
    id: 1,
    name: "Sp. Mata",
    icon: "👁️",
    link: "/doctors/eye"
  },
  {
    id: 2,
    name: "Sp. Kulit",
    icon: "🧴",
    link: "/doctors/dermatology"
  },
  {
    id: 3,
    name: "Sp. Kandungan",
    icon: "🤱",
    link: "/doctors/obstetrics"
  },
  {
    id: 4,
    name: "Sp. THT",
    icon: "👂",
    link: "/doctors/ent"
  },
  {
    id: 5,
    name: "Sp. Anak",
    icon: "👶",
    link: "/doctors/pediatrics"
  },
  {
    id: 6,
    name: "Sp. Penyakit Dalam",
    icon: "🫀",
    link: "/doctors/internal"
  }
];

export default function SpecialistSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-white via-lilac-50 to-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Konsultasi Spesialis Tepercaya
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Konsultasi dengan dokter spesialis berpengalaman untuk mendapatkan perawatan terbaik
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
          {specialists.map((specialist) => (
            <Link
              key={specialist.id}
              href={specialist.link}
              className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-purple-200 transition-all duration-300 border border-purple-100 hover:border-purple-300 hover:scale-105"
            >
              <div className="text-center">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {specialist.icon}
                </div>
                <h3 className="text-gray-800 font-semibold text-sm md:text-base group-hover:text-purple-600 transition-colors">
                  {specialist.name}
                </h3>
                <div className="mt-3 flex justify-center">
                  <svg className="w-5 h-5 text-purple-500 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/doctors"
            className="inline-flex items-center text-purple-600 hover:text-purple-700 font-semibold text-lg transition-colors group"
          >
            Lihat Semua Spesialis
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
