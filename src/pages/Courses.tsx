import { Link } from 'react-router-dom';
import { Clock, TrendingUp, Check, ChevronDown, ChevronUp } from 'lucide-react';
import contentData from '../data/content.json';
import { useState, useEffect, useRef } from 'react';

export default function Courses() {
  const { programs } = contentData;
  const { curriculamprograms } = contentData;
  const [expandedProgram, setExpandedProgram] = useState<number | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.observe-animation');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  const toggleProgram = (index: number) => {
    setExpandedProgram(expandedProgram === index ? null : index);
  };

  type VideoItem = {
  title: string;
  thumbnail: string;
  youtubeUrl: string;
  };

  const videos: VideoItem[] = [
    {
      title: "About courses",
      thumbnail: "/images/1.png",
      youtubeUrl: "https://www.youtube.com/watch?v=DV-AJIvalyA",
    },
    {
      title: "Who can join?",
      thumbnail: "/images/2.png",
      youtubeUrl: "https://www.youtube.com/watch?v=DV-AJIvalyA",
    },
    {
      title: "How to apply?",
      thumbnail: "/images/3.png",
      youtubeUrl: "https://www.youtube.com/watch?v=DV-AJIvalyA",
    },
  ];


  return (
    <div className="min-h-screen bg-[#fdfbe8]">
      <section className="relative pt-32 pb-16 overflow-hidden">
        <img
          src="/images/piano1.webp"
          alt="Piano background"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />

        <div className="relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-yellow-500 mb-6">
              Our Programs
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto">
              Structured pathways designed to transform aspiring musicians into professional artists
            </p>
          </div>
        </div>
      </section>

      <section className="pt-32 bg-[#fdfbe8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {programs.map((program, index) => (
              <div
               
                key={index}
                className="observe-animation opacity-0 bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-4 border-yellow-400"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="p-8">
                  <h3 className="text-3xl font-bold text-charcoal-900 mb-2">
                    {program.name}
                  </h3>

                  <div className="flex items-center gap-4 mb-4 text-sm text-charcoal-600">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{program.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>{program.level}</span>
                    </div>
                  </div>

                  <p className="text-charcoal-700 mb-6 leading-relaxed">
                    {program.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-bold text-charcoal-900 mb-3 flex items-center gap-2">
                      <Check className="w-5 h-5 text-yellow-400" />
                      What You'll Learn
                    </h4>
                    <ul className="space-y-2">
                      {program.outcomes.slice(0, 4).map((outcome, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-charcoal-700">
                          <Check className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                    {program.outcomes.length > 4 && (
                      <button
                        onClick={() => toggleProgram(index)}
                        className="text-yellow-600 hover:text-yellow-700 font-semibold text-sm mt-3 flex items-center gap-1"
                      >
                        {expandedProgram === index ? (
                          <>
                            Show less <ChevronUp className="w-4 h-4" />
                          </>
                        ) : (
                          <>
                            Show {program.outcomes.length - 4} more{' '}
                            <ChevronDown className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    )}

                    {expandedProgram === index && (
                      <ul className="space-y-2 mt-3 animate-fade-in">
                        {program.outcomes.slice(4).map((outcome, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-charcoal-700">
                            <Check className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <Link
                    to="/contact"
                    className="block w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 bg-charcoal-900 text-white hover:bg-charcoal-800 hover:shadow-lg"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="relative max-w-4xl mx-auto">

            {/* Section Heading */}
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-charcoal-900 tracking-tight">
                Detailed Curriculum Breakdown
              </h2>
              <p className="mt-4 text-lg text-charcoal-700 max-w-2xl mx-auto">
                A structured learning journey designed to build technique, confidence, and musical mastery.
              </p>
            </div>

            {/* Curriculum Cards */}
            <div className="space-y-10">
              {curriculamprograms.map((curriculam, index) => (
                <div
                  key={index}
                  className="observe-animation opacity-0 group relative bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
                  style={{ animationDelay: `${index * 120}ms` }}
                >
                  {/* Left accent bar */}
                  <div className="absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-yellow-400 to-amber-500" />

                  <div className="p-8 md:p-10">
                    {/* Header Row */}
                    <div className="flex items-start gap-6 mb-6">
                      {/* Step Number */}
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-yellow-100 text-yellow-700 font-bold flex items-center justify-center text-lg">
                        {index + 1}
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-charcoal-900 mb-2">
                          {curriculam.name}
                        </h3>
                        <div className="h-1 w-16 bg-yellow-400 rounded-full" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="bg-gray-50 rounded-xl p-6 md:p-8">
                      <ul className="space-y-3">
                        {curriculam.points.map((point, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-charcoal-700 leading-relaxed"
                          >
                            {/* Custom bullet */}
                            <span className="mt-2 w-2 h-2 rounded-full bg-yellow-500 flex-shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Bottom hover glow */}
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </div>
              ))}
            </div>
          </div>


        </div>
      </section>

      <section className="py-16 bg-[#fdfbe8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Heading */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-charcoal-900">
              Course Overview
            </h2>
            {/* <p className="mt-4 text-lg text-charcoal-700 max-w-2xl mx-auto">
              Real moments from our classrooms, performances, and training sessions.
            </p> */}
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {videos.map((video, index) => (
              <a
                key={index}
                href={video.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                {/* Reel-style Card */}
                <div className="relative overflow-hidden rounded-2xl bg-black shadow-xl transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl">

                  {/* 9:16 Aspect Ratio */}
                  {/* <div className="relative aspect-[9/16]"> */}
                  <div className="relative h-[420px]">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition duration-500" />

                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-7 h-7 text-charcoal-900 ml-1"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h3 className="mt-5 text-lg font-semibold text-charcoal-900 text-center leading-snug group-hover:text-yellow-600 transition">
                  {video.title}
                </h3>
              </a>
            ))}
          </div>
        </div>
      </section>



      <section className="py-20 bg-[#fdfbe8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-charcoal-900 to-charcoal-800 rounded-2xl p-12 text-center text-black">
            <h2 className="text-4xl font-bold mb-4">
              Not Sure Which Program is Right for You?
            </h2>
            <p className="text-xl text-black-300 mb-8">
              Our admissions team will help you find the perfect program based on your experience level and goals
            </p>
            <Link
              to="/contact"
              className="inline-block bg-yellow-400 text-charcoal-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-500 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              Talk to an Advisor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
