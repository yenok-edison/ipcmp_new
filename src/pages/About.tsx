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
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center bg-no-repeat pt-32 pb-16"
        style={{ backgroundImage: "url('/images/bgabout.jpg')" }}
      >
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

      {/* Master Teacher Section */}
      {/* <section className="relative bg-gradient-to-br from-white via-yellow-50 to-white py-24"> */}
      <section className="relative bg-[#fdfbe8] py-24">
      {/* <section className="section-surface"> */}
        {/* Decorative Accent Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          {/* <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-200 rounded-full blur-3xl opacity-30 animate-pulse"></div> */}
          {/* <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-yellow-300 rounded-full blur-3xl opacity-30 animate-pulse"></div> */}
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Teacher Images */}
            <div className="space-y-6 lg:space-y-12">
              {[masterTeacher.image, masterTeacher.image2].map((src, idx) => (
                <div
                  key={idx}
                  className="aspect-square rounded-3xl overflow-hidden shadow-2xl transform transition duration-500 hover:scale-105"
                >
                  <img src={src} alt={masterTeacher.name} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            {/* Teacher Content */}
            <div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
                {masterTeacher.name}
              </h2>
              <p className="text-xl text-yellow-600 font-semibold uppercase tracking-wide">
                {masterTeacher.title}
              </p>
              {/* Credentials */}
              {/* <div className="mt-6 bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"> */}
              <div className="mt-8 bg-gradient-to-r from-yellow-100 via-yellow-50 to-white rounded-2xl p-6 md:p-8 border border-yellow-300 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <Award className="w-6 h-6 text-yellow-500" />
                  <h3 className="text-xl font-bold text-gray-900">Credentials</h3>
                </div>
                <ul className="space-y-2 list-disc list-inside text-gray-700">
                  {masterTeacher.credentials.map((credential, i) => (
                    <li key={i}>{credential}</li>
                  ))}
                </ul>
              </div>
              {/* Bio */}
              <div className="mt-8 prose prose-lg text-gray-700 max-w-none">
                {masterTeacher.bio.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              {/* Achievements */}
              <div className="mt-8 bg-gradient-to-r from-yellow-100 via-yellow-50 to-white rounded-2xl p-6 md:p-8 border border-yellow-300 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <Award className="w-6 h-6 text-yellow-500" />
                  <h3 className="text-xl font-bold text-gray-900">Notable Achievements</h3>
                </div>
                <ul className="space-y-2 list-disc list-inside text-gray-700">
                  {masterTeacher.achievements.map((ach, i) => (
                    <li key={i}>{ach}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Accordion Section */}
      {/* <section className="relative py-32 bg-gradient-to-br from-yellow-50 via-white to-gray-100">
        <div className="absolute inset-0 pointer-events-none">
          <div className="w-96 h-96 bg-yellow-100 rounded-full blur-3xl opacity-30 animate-pulse absolute top-0 left-0"></div>
          <div className="w-96 h-96 bg-yellow-200 rounded-full blur-3xl opacity-20 animate-pulse absolute bottom-0 right-0"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Why IPCMP Was Created
            </h2>
            <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              {whyIpcmp}
            </p>
          </header>
          <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
            {academyFeatures.map((feature, idx) => (
              <div
                key={idx}
                className={`overflow-hidden bg-white rounded-2xl shadow-2xl border border-yellow-100 transition-transform duration-500 ease-in-out ${
                  expandedFeature === idx ? 'scale-100 opacity-100' : 'scale-95 opacity-90'
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <button
                  onClick={() => toggleFeature(idx)}
                  className="w-full px-6 py-4 flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-yellow-400 hover:bg-yellow-50 transition-colors duration-300"
                  aria-expanded={expandedFeature === idx}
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
                  <div className="px-6 pb-4 animate-fade-in">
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
      </section> */}
      <section className="relative py-32">
        {/* Background layer: gradient + image + subtle vignette + static blobs */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          {/* Image + color tint using multiple backgrounds and CSS filters */}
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

        {/* Content (above background) */}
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

      {/* Faculty Section */}
      <section className="py-24 bg-gradient-to-br from-white via-yellow-50 to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex flex-col sm:flex-row sm:items-center justify-center gap-3 mb-4">
              <Users className="w-10 h-10 text-yellow-500" />
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                Meet Our Faculty
              </h2>
            </div>
            <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
              Learn from world-class musicians and dedicated educators
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
            {faculty.map((instructor, idx) => (
              <div
                key={idx}
                className="relative bg-white rounded-2xl shadow-xl overflow-hidden transform transition duration-300 hover:-translate-y-1"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={instructor.image}
                    alt={instructor.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{instructor.name}</h3>
                  <p className="text-yellow-600 font-semibold mb-2">{instructor.instrument}</p>
                  {instructor.credentials && (
                    <p className="text-sm text-gray-600 mb-3">{instructor.credentials}</p>
                  )}
                  <div className="pt-3 border-t border-gray-200">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Specialization:</span> {instructor.specialization}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Videos Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-yellow-50">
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
            Schedule a Visit
          </a>
        </div>
      </section>
    </div>
  );
}
