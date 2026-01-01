import { useState } from 'react';
import { ChevronDown, ChevronUp, Award, Users } from 'lucide-react';
import contentData from '../data/content.json';

export default function About() {
  const { masterTeacher, academyFeatures, faculty, whyIpcmp } = contentData;
  const [expandedFeature, setExpandedFeature] = useState<number | null>(0);

  const toggleFeature = (index: number) => {
    setExpandedFeature(expandedFeature === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
    
      <section className="relative pt-32 pb-16 overflow-hidden">
        <img
          src="/images/bgabout.webp"
          alt="About background"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-yellow-500 tracking-tight">
            About Our Academy
          </h1>
          <p className="text-lg sm:text-xl text-white font-semibold">
            International Pre-College Music Program
          </p>
          <p className="text-base sm:text-lg text-white max-w-3xl mx-auto leading-relaxed">
            A two-year intensive pathway preparing young musicians for international conservatory auditions — combining one-to-one tuition, ensemble work, music theory, aural skills, and audition coaching.
          </p>
        </div>
      </section>

      <section className="relative bg-[#fdfbe8] py-28 overflow-hidden">

        {/* Ambient glow layers */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-yellow-200/40 blur-[140px]" />
        <div className="pointer-events-none absolute -bottom-40 -right-32 w-[420px] h-[420px] rounded-full bg-amber-200/40 blur-[140px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

            {/* LEFT – CONTENT */}
            <div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
                {masterTeacher.name}
              </h2>

              <p className="text-xl text-yellow-700 font-semibold uppercase tracking-widest mb-10">
                {masterTeacher.title}
              </p>

              {/* Credentials */}
              <div className="mb-10 rounded-2xl border border-yellow-300 bg-white/80 backdrop-blur-xl shadow-xl p-8 transition hover:shadow-2xl">
                <div className="flex items-center gap-3 mb-5">
                  <Award className="w-6 h-6 text-yellow-500" />
                  <h3 className="text-xl font-bold text-gray-900">Credentials</h3>
                </div>

                <ul className="space-y-3">
                  {masterTeacher.credentials.map((credential, i) => (
                    <li key={i} className="flex gap-3 text-gray-700">
                      <span className="mt-2 w-2 h-2 rounded-full bg-yellow-500 flex-shrink-0" />
                      <span>{credential}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bio */}
              {/* <div className="prose prose-lg text-gray-700 max-w-none mb-12">
                {masterTeacher.bio.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div> */}
              <div className="prose prose-lg text-gray-700 max-w-none mb-12 space-y-4">
                {masterTeacher.bio.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>


              {/* Achievements */}
              <div className="rounded-2xl border border-yellow-300 bg-white/80 backdrop-blur-xl shadow-xl p-8 transition hover:shadow-2xl">
                <div className="flex items-center gap-3 mb-5">
                  <Award className="w-6 h-6 text-yellow-500" />
                  <h3 className="text-xl font-bold text-gray-900">Notable Achievements</h3>
                </div>

                <ul className="space-y-3">
                  {masterTeacher.achievements.map((ach, i) => (
                    <li key={i} className="flex gap-3 text-gray-700">
                      <span className="mt-2 w-2 h-2 rounded-full bg-yellow-500 flex-shrink-0" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* RIGHT – VISUALS */}
            <div className="space-y-10 lg:space-y-14">

              {/* Image Stack */}
              {[masterTeacher.image, masterTeacher.image2].map((src, idx) => (
                <div
                  key={idx}
                  className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl group"
                >
                  <img
                    src={src}
                    alt={masterTeacher.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
                </div>
              ))}

              {/* Video CTA */}
              {/* <p className="text-xl text-center text-yellow-700 font-semibold tracking-widest mb-10">
                What is IPCMP?
              </p> */}
              
              <p className="text-xs md:text-sm text-center text-yellow-700 font-medium uppercase tracking-[0.3em] mb-8">
                About the Program
              </p>

              <a
                href={masterTeacher.youtubeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block h-[360px] rounded-3xl overflow-hidden shadow-2xl group"
              >
                <img
                  src={masterTeacher.videoCoverImage}
                  alt="Masterclass Preview"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-xl transition group-hover:scale-110">
                    <svg
                      className="w-10 h-10 text-red-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M6 4l12 6-12 6V4z" />
                    </svg>
                  </div>
                </div>
              </a>

            </div>
          </div>
        </div>
      </section>

      <section className="relative py-32 bg-[#fdfbe8]">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(255,244,229,0.06), rgba(255,244,229,0.06)), url('/images/piano.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              backgroundBlendMode: "overlay",
              filter: "brightness(0.62) contrast(1.05) saturate(1.15)",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Why IPCMP Was Created
            </h2>
            <p className="mt-4 text-lg md:text-xl text-yellow-100 max-w-3xl mx-auto leading-relaxed">
              {whyIpcmp}
            </p>
          </header>

          <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
            {academyFeatures.map((feature, idx) => (
              <div
                key={idx}
                className={`overflow-hidden bg-white rounded-2xl shadow-2xl border border-yellow-100 transition-transform duration-500 ease-in-out ${
                  expandedFeature === idx ? "scale-100 opacity-100" : "scale-95 opacity-90"
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <button
                  type="button"
                  onClick={() => toggleFeature(idx)}
                  aria-expanded={expandedFeature === idx}
                  className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-yellow-50 transition-colors duration-300
                            focus:outline-none focus:ring-0
                            focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900 text-left">
                    {feature.title}
                  </h3>
                  {expandedFeature === idx ? (
                    <ChevronUp className="w-6 h-6 text-yellow-500" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-gray-400" />
                  )}
                </button>

                {expandedFeature === idx && (
                  <div className="px-6 pb-6 animate-fade-in">
                    <ul className="list-disc list-inside text-gray-700 space-y-1 md:space-y-2">
                      {feature.content.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-28 bg-[#fdfbe8] overflow-hidden">

        {/* Soft ambient accents */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-yellow-200/30 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-32 -right-32 w-[420px] h-[420px] rounded-full bg-amber-200/30 blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Meet Our Faculty
            </h2>
            <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
              Learn from world-class musicians and dedicated educators
            </p>
          </div>

          {/* Faculty Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {faculty.map((instructor, idx) => (
              <div
                key={idx}
                className="group relative rounded-3xl overflow-hidden
                          bg-white shadow-xl border border-gray-200
                          transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={instructor.image}
                    alt={instructor.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Subtle image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
                </div>

                {/* Content */}
                <div className="relative p-7 text-center">
                  <h3 className="text-2xl font-extrabold text-gray-900 mb-1">
                    {instructor.name}
                  </h3>

                  <p className="text-sm uppercase tracking-widest text-yellow-700 font-bold mb-2">
                    {instructor.instrument}
                  </p>

                  {instructor.credentials && (
                    <p className="text-sm text-gray-600 mb-4">
                      {instructor.credentials}
                    </p>
                  )}

                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold text-gray-900">
                        Specialization:
                      </span>{" "}
                      {instructor.specialization}
                    </p>
                  </div>
                </div>

                {/* Gold accent */}
                <div className="absolute bottom-0 left-0 right-0 h-[3px]
                                bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500
                                scale-x-0 group-hover:scale-x-100
                                transition-transform duration-500 origin-left" />
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Faculty Videos Section */}
      <section className="py-24 bg-[#fdfbe8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Watch Our Faculty in Action
            </h2>
            <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
              Explore performances by our faculty
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
            {[
              {
                href: 'https://www.youtube.com/watch?v=to9detC7IHE',
                image: '/images/faculty/patelpiano1.png',
                alt: 'Faculty Performance 1',
              },
              {
                href: 'https://www.youtube.com/watch?v=vSjePpuEOiE',
                image: '/images/faculty/patelpiano2.png',
                alt: 'Faculty Performance 2',
              },
            ].map((video, idx) => (
              <a
                key={idx}
                href={video.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="aspect-video relative">
                  <img
                    src={video.image}
                    alt={video.alt}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                    <div className="bg-white bg-opacity-20 rounded-full p-4 transition duration-300 group-hover:bg-opacity-30">
                      <svg className="w-12 h-12 text-white transition duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-br from-yellow-400 to-yellow-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal-900 mb-6">
            Experience Excellence in Music Education
          </h2>
          <a
            href="/contact"
            className="inline-block bg-charcoal-900 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-charcoal-800 transition duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            Apply Now
          </a>
        </div>
      </section>
    </div>
  );
}
