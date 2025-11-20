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

  return (
    <div className="min-h-screen bg-[#fdfbe8]">
      <section
        className="relative bg-cover bg-center bg-no-repeat pt-32 pb-16"
        style={{ backgroundImage: "url('/images/piano1.jpg')" }}
      >
      {/* <section className="bg-[#fdfbe8] pt-32 pb-20"> */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                // key={index}
                // className={`observe-animation opacity-0 bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                //   index === 1 ? 'lg:scale-105 border-4 border-yellow-400' : ''
                // }`}
                // style={{ animationDelay: `${index * 150}ms` }}
                key={index}
                className="observe-animation opacity-0 bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-4 border-yellow-400"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* {index === 1 && (
                  <div className="bg-yellow-400 text-charcoal-900 text-center py-2 font-bold text-sm">
                    MOST POPULAR
                  </div>
                )} */}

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

                  {/* <Link
                    to="/contact"
                    className={`block w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                      index === 1
                        ? 'bg-yellow-400 text-charcoal-900 hover:bg-yellow-500 hover:shadow-lg'
                        : 'bg-charcoal-900 text-white hover:bg-charcoal-800 hover:shadow-lg'
                    }`}
                  >
                    Apply Now
                  </Link> */}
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

          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-charcoal-900 mb-8 text-center">
              Detailed Curriculum Breakdown
            </h2>

            <div className="space-y-6">
              {curriculamprograms.map((curriculam, index) => (
                <div
                  key={index}
                  className="observe-animation opacity-0 bg-gradient-to-br from-gray-50 to-white rounded-xl p-8 border-2 border-gray-200"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <h3 className="text-2xl font-bold text-charcoal-900 mb-4">
                    {curriculam.name}
                  </h3>
                  <div className="bg-white rounded-lg p-6 shadow-sm">
                    <ul className="text-charcoal-700 leading-relaxed list-disc pl-6">
                      {curriculam.points.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* <section className="py-20 bg-[#fdfbe8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-charcoal-900 mb-6 text-center">
              Investment in Your Musical Future
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-yellow-50 rounded-lg p-6 border-2 border-yellow-400">
                <h3 className="font-bold text-charcoal-900 mb-2">Flexible Payment</h3>
                <p className="text-sm text-charcoal-700">
                  Monthly installments or annual payment with discount
                </p>
              </div>
              <div className="bg-yellow-50 rounded-lg p-6 border-2 border-yellow-400">
                <h3 className="font-bold text-charcoal-900 mb-2">Scholarships Available</h3>
                <p className="text-sm text-charcoal-700">
                  Merit-based and need-based financial aid programs
                </p>
              </div>
              <div className="bg-yellow-50 rounded-lg p-6 border-2 border-yellow-400">
                <h3 className="font-bold text-charcoal-900 mb-2">What's Included</h3>
                <p className="text-sm text-charcoal-700">
                  All lessons, materials, studio time, and performance opportunities
                </p>
              </div>
            </div>

            <div className="text-center">
              <p className="text-charcoal-700 mb-6">
                Ready to start your journey? Schedule a consultation to discuss which program is right for you.
              </p>
              <Link
                to="/contact"
                className="inline-block bg-yellow-400 text-charcoal-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-500 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                Schedule Consultation
              </Link>
            </div>
          </div>
        </div>
      </section> */}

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
