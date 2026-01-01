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
      {/* <section className="pt-32 pb-20" style={{ backgroundColor: "#fdfbe8" }}> */}
      {/* <section
        className="relative bg-cover bg-center bg-no-repeat pt-32 pb-16"
        style={{ backgroundImage: "url('/images/bgvocal.png')" }}
      > */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <img
          src="/images/bgvocal.webp"
          alt="Vocal training background"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-yellow-500 mb-6">
              Get In Touch
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto">
              Take the first step toward your musical career. We're here to answer your questions and guide you through the enrollment process.
            </p>
          </div>
        </div>
      </section>

      <section className="relative min-h-screen bg-[#fdfbe8] py-16">
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Contact Form Section */}
            <div className="observe-animation opacity-0">
              <h2 className="text-4xl font-extrabold text-charcoal-900 mb-10 tracking-tight text-center">
                Send Us a Message
              </h2>
              <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100 hover:shadow-yellow-200 transition-shadow duration-500">
                <ContactForm/>
              </div>
            </div>

            {/* Contact Information Section */}
            <div className="observe-animation opacity-0 space-y-12">
              <div>
                <h2 className="text-4xl font-extrabold text-charcoal-900 mb-10 tracking-tight text-center">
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
                      {/* <div className="bg-white p-4 rounded-xl shadow-md">
                        <Clock className="w-7 h-7 text-charcoal-900" />
                      </div> */}
                      {/* <div>
                        <h3 className="font-semibold text-charcoal-900 mb-1">Hours</h3>
                        <p className="text-charcoal-800">{academy.contact.hours}</p>
                      </div> */}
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
                      // { href: academy.social.twitter, icon: <Twitter className="w-6 h-6" />, label: "Twitter" },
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

      <section className="py-20 bg-gradient-to-br from-[#fdfbe8] to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content (longer side) */}
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl p-12 shadow-xl">
              <h2 className="text-4xl font-bold text-charcoal-900 mb-6">
                Ready to Start Your Journey?
              </h2>
              <p className="text-xl text-charcoal-800 mb-10">
                Take the first step toward mastering your musical goals today.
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
              {/* <h2 className="text-3xl font-bold text-charcoal-900 mb-6 text-center lg:text-left">
                Visit Our Campus
              </h2> */}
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
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
