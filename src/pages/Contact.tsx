import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import contentData from '../data/content.json';
import { useEffect, useRef } from 'react';

export default function Contact() {
  const { academy } = contentData;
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

  return (
    <div className="min-h-screen bg-white">
      {/* <section className="bg-gradient-to-br from-gray-50 to-white pt-32 pb-20"> */}
      <section className="pt-32 pb-20" style={{ backgroundColor: "#fdfbe8" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-charcoal-900 mb-6">
              Get In Touch
            </h1>
            <p className="text-xl text-charcoal-700 max-w-3xl mx-auto">
              Take the first step toward your musical career. We're here to answer your questions and guide you through the enrollment process.
            </p>
          </div>
        </div>
      </section>

      <section className="relative min-h-screen bg-[#fdfbe8] py-16">
        {/* <div className="absolute inset-0 bg-gradient-to-br from-yellow-100 via-transparent to-yellow-200 opacity-40 pointer-events-none"></div> */}

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Contact Form Section */}
            <div className="observe-animation opacity-0">
              <h2 className="text-4xl font-extrabold text-charcoal-900 mb-10 tracking-tight">
                Send Us a Message
              </h2>
              <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100 hover:shadow-yellow-200 transition-shadow duration-500">
                <ContactForm />
              </div>
            </div>

            {/* Contact Information Section */}
            <div className="observe-animation opacity-0 space-y-12">
              <div>
                <h2 className="text-4xl font-extrabold text-charcoal-900 mb-10 tracking-tight">
                  Contact Information
                </h2>

                {/* Gradient Card */}
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-3xl p-10 shadow-xl mb-10">
                  <div className="space-y-8">
                    {/* Phone */}
                    <div className="flex items-start gap-5">
                      <div className="bg-white p-4 rounded-xl shadow-md">
                        <Phone className="w-7 h-7 text-charcoal-900" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-charcoal-900 mb-1">Phone</h3>
                        <a
                          href={`tel:${academy.contact.phone}`}
                          className="text-charcoal-800 hover:text-charcoal-900 transition-colors duration-300"
                        >
                          {academy.contact.phone}
                        </a>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-5">
                      <div className="bg-white p-4 rounded-xl shadow-md">
                        <Mail className="w-7 h-7 text-charcoal-900" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-charcoal-900 mb-1">Email</h3>
                        <a
                          href={`mailto:${academy.contact.email}`}
                          className="text-charcoal-800 hover:text-charcoal-900 transition-colors duration-300"
                        >
                          {academy.contact.email}
                        </a>
                      </div>
                    </div>

                    {/* Address */}
                    <div className="flex items-start gap-5">
                      <div className="bg-white p-4 rounded-xl shadow-md">
                        <MapPin className="w-7 h-7 text-charcoal-900" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-charcoal-900 mb-1">Address</h3>
                        <p className="text-charcoal-800">{academy.contact.address}</p>
                      </div>
                    </div>

                    {/* Hours */}
                    <div className="flex items-start gap-5">
                      <div className="bg-white p-4 rounded-xl shadow-md">
                        <Clock className="w-7 h-7 text-charcoal-900" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-charcoal-900 mb-1">Hours</h3>
                        <p className="text-charcoal-800">{academy.contact.hours}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Media Card */}
                <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100">
                  <h3 className="font-bold text-charcoal-900 mb-6 text-xl">Follow Us</h3>
                  <p className="text-charcoal-700 mb-8">
                    Stay connected and get updates on events, performances, and success stories.
                  </p>
                  <div className="flex gap-4">
                    {[
                      { href: academy.social.facebook, icon: <Facebook className="w-6 h-6" />, label: "Facebook" },
                      { href: academy.social.instagram, icon: <Instagram className="w-6 h-6" />, label: "Instagram" },
                      { href: academy.social.youtube, icon: <Youtube className="w-6 h-6" />, label: "YouTube" },
                      { href: academy.social.twitter, icon: <Twitter className="w-6 h-6" />, label: "Twitter" },
                    ].map((social, idx) => (
                      <a
                        key={idx}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="bg-gray-100 p-4 rounded-xl hover:bg-yellow-400 hover:text-charcoal-900 transition-all duration-300 hover:scale-110 shadow-md"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="bg-white"> */}
      {/* <section className="bg-white" style={{ backgroundColor: "#fdfbe8" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="observe-animation opacity-0">
              <h2 className="text-3xl font-bold text-charcoal-900 mb-8">
                Send Us a Message
              </h2>
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
                <ContactForm />
              </div>
            </div>

            <div className="observe-animation opacity-0 space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-charcoal-900 mb-8">
                  Contact Information
                </h2>

                <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl p-8 shadow-xl mb-8">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-white p-3 rounded-lg">
                        <Phone className="w-6 h-6 text-charcoal-900" />
                      </div>
                      <div>
                        <h3 className="font-bold text-charcoal-900 mb-1">Phone</h3>
                        <a
                          href={`tel:${academy.contact.phone}`}
                          className="text-charcoal-800 hover:text-charcoal-900 transition-colors duration-300"
                        >
                          {academy.contact.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="bg-white p-3 rounded-lg">
                        <Mail className="w-6 h-6 text-charcoal-900" />
                      </div>
                      <div>
                        <h3 className="font-bold text-charcoal-900 mb-1">Email</h3>
                        <a
                          href={`mailto:${academy.contact.email}`}
                          className="text-charcoal-800 hover:text-charcoal-900 transition-colors duration-300"
                        >
                          {academy.contact.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="bg-white p-3 rounded-lg">
                        <MapPin className="w-6 h-6 text-charcoal-900" />
                      </div>
                      <div>
                        <h3 className="font-bold text-charcoal-900 mb-1">Address</h3>
                        <p className="text-charcoal-800">
                          {academy.contact.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="bg-white p-3 rounded-lg">
                        <Clock className="w-6 h-6 text-charcoal-900" />
                      </div>
                      <div>
                        <h3 className="font-bold text-charcoal-900 mb-1">Hours</h3>
                        <p className="text-charcoal-800">
                          {academy.contact.hours}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
                  <h3 className="font-bold text-charcoal-900 mb-4">Follow Us</h3>
                  <p className="text-charcoal-700 mb-6">
                    Stay connected and get updates on events, performances, and success stories.
                  </p>
                  <div className="flex gap-3">
                    <a
                      href={academy.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-100 p-3 rounded-lg hover:bg-yellow-400 hover:text-charcoal-900 transition-all duration-300 hover:scale-110"
                      aria-label="Facebook"
                    >
                      <Facebook className="w-6 h-6" />
                    </a>
                    <a
                      href={academy.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-100 p-3 rounded-lg hover:bg-yellow-400 hover:text-charcoal-900 transition-all duration-300 hover:scale-110"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-6 h-6" />
                    </a>
                    <a
                      href={academy.social.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-100 p-3 rounded-lg hover:bg-yellow-400 hover:text-charcoal-900 transition-all duration-300 hover:scale-110"
                      aria-label="YouTube"
                    >
                      <Youtube className="w-6 h-6" />
                    </a>
                    <a
                      href={academy.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-100 p-3 rounded-lg hover:bg-yellow-400 hover:text-charcoal-900 transition-all duration-300 hover:scale-110"
                      aria-label="Twitter"
                    >
                      <Twitter className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="observe-animation opacity-0">
            <h2 className="text-3xl font-bold text-charcoal-900 mb-8 text-center">
              Visit Our Campus
            </h2>
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <iframe
                src={academy.contact.mapEmbed}
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="IPCMP Location"
                className="w-full"
              ></iframe>
            </div>
            <div className="text-center mt-6">
              <p className="text-charcoal-700">
                Located in the heart of the Arts District, our campus features state-of-the-art facilities and easy access to cultural venues.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold text-charcoal-900 mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-charcoal-800 mb-8">
              Join our upcoming open house to tour the facilities, meet the faculty, and experience a sample lesson.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`tel:${academy.contact.phone}`}
                className="inline-block bg-charcoal-900 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-charcoal-800 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                Call Now
              </a>
              <a
                href={`mailto:${academy.contact.email}`}
                className="inline-block bg-white text-charcoal-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section> */}
      <section className="py-20 bg-gradient-to-br from-[#fdfbe8] to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content (longer side) */}
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl p-12 shadow-xl">
              <h2 className="text-4xl font-bold text-charcoal-900 mb-6">
                Ready to Start Your Journey?
              </h2>
              <p className="text-xl text-charcoal-800 mb-10">
                Join our upcoming open house to tour the facilities, meet the faculty, and experience a sample lesson.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`tel:${academy.contact.phone}`}
                  className="inline-block bg-charcoal-900 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-charcoal-800 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  Call Now
                </a>
                <a
                  href={`mailto:${academy.contact.email}`}
                  className="inline-block bg-white text-charcoal-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  Email Us
                </a>
              </div>
            </div>

            {/* Right Content (map, smaller side) */}
            <div className="observe-animation opacity-0">
              <h2 className="text-3xl font-bold text-charcoal-900 mb-6 text-center lg:text-left">
                Visit Our Campus
              </h2>
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <iframe
                  src={academy.contact.mapEmbed}
                  width="100%"
                  height="300" 
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="IPCMP Location"
                  className="w-full"
                ></iframe>
              </div>
              <p className="text-charcoal-700 mt-4 text-center lg:text-left">
                Located in the heart of the Arts District, our campus features state-of-the-art facilities and easy access to cultural venues.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
