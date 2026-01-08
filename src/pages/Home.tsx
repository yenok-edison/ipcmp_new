// src/components/Home.tsx
import { Link } from 'react-router-dom';
import { Award, Music, Briefcase, ArrowRight, Star, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import contentData from '../data/content.json';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

type ImageItem = {
  src: string;
  alt: string;
};

export default function Home() {
    const { hero, features, featuredAlumni, alumniGrid, aboutDescription, videoItems } = contentData;
    const observerRef = useRef<IntersectionObserver | null>(null);

    // hero image fallback: prefer contentData hero.image, otherwise public image path
    const heroImage = hero.image || '/images/hero-piano.jpg';

    useEffect(() => {
        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in-up');
                    }
                });
            },
            { threshold: 0.12 }
        );

        const elements = document.querySelectorAll('.observe-animation');
        elements.forEach((el) => observerRef.current?.observe(el));

        return () => {
            observerRef.current?.disconnect();
        };
    }, []);

    const getIcon = (iconName: string) => {
        switch (iconName) {
            case 'award':
                return <Award className="w-8 h-8" />;
            case 'music':
                return <Music className="w-8 h-8" />;
            case 'briefcase':
                return <Briefcase className="w-8 h-8" />;
            default:
                return <Star className="w-8 h-8" />;
        }
    };


    const featuresContainerVariants = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.06 } },
    };

    const featureCardVariant = {
        hidden: { opacity: 0, y: 18, scale: 0.995 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
    };

    const images: ImageItem[] = [
    { src: "/images/gallery/gallery-1.webp", alt: "gallery-1" },
    { src: "/images/gallery/gallery-2.webp", alt: "gallery-2" },
    { src: "/images/gallery/gallery-3.webp", alt: "gallery-3" },
    { src: "/images/gallery/gallery-4.webp", alt: "gallery-4" },
    { src: "/images/gallery/gallery-5.jpg", alt: "gallery-5" },
    ];
    
    const prevRef = useRef<HTMLButtonElement | null>(null);
    const nextRef = useRef<HTMLButtonElement | null>(null);

    return (
        <div className="min-h-screen bg-white relative overflow-hidden text-charcoal-900">
            {/* HERO */}
            <section className="relative hero-section pt-28 pb-28 overflow-hidden">
                {/* background image */}
                <img
                    src={heroImage}
                    alt="Hero background"
                    className="absolute inset-0 w-full h-full object-cover hero-image pointer-events-none"
                    aria-hidden="true"
                />

                {/* content */}
                <div className="relative z-20 max-w-6xl mx-auto px-6 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 36 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                        className="text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-md text-yellow-500"
                    >
                        {hero.headline}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.25, duration: 0.8 }}
                        className="mt-6 text-xl md:text-2xl text-white/90 max-w-3xl mx-auto"
                    >
                        {hero.subheadline}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        whileHover={{ scale: 1.04 }}
                        className="mt-8 inline-block"
                    >
                        <Link
                            to="/contact"
                            className="relative inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-lg shadow-2xl bg-gradient-to-r from-yellow-400 to-yellow-500 text-charcoal-900 hover:brightness-105 transition"
                        >
                            {hero.cta}
                            <ArrowRight className="w-5 h-5" />
                            {/* animated accent */}
                            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-white/20 rounded-full blur-sm animate-pulse" />
                        </Link>
                    </motion.div>
                </div>

                {/* decorative SVG wave at bottom */}
                <div className="absolute left-0 right-0 bottom-0 overflow-hidden leading-none">
                    <svg className="relative block w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M0,0 C300,100 900,0 1200,80 L1200,120 L0,120 Z" fill="rgba(255,255,255,0.95)"></path>
                    </svg>
                </div>
            </section>

            {/* ABOUT / FEATURES */}

            {/* About section with left/right description and right-side image */}
            {/* <section className="relative py-20 bg-white overflow-hidden"> */}
            <section className="relative py-20 overflow-hidden" style={{ backgroundColor: "#fdfbe8" }}>
                <div className="relative z-10 max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        {/* Left: Description */}
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.7 }}
                            className="observe-animation lg:col-span-7"
                        >
                            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-charcoal-900">
                                About <strong>IPCMP</strong>
                            </h2>

                            <div className="space-y-4 max-w-prose text-lg text-charcoal-700">
                                <p>{aboutDescription.description_1}</p>
                                <p>{aboutDescription.description_2}</p>
                                <p>{aboutDescription.description_3}</p>
                            </div>
                        </motion.div>

                        {/* Right: Image */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98, y: 12 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.8 }}
                            className="observe-animation lg:col-span-5 flex justify-center items-start "
                        >
                            <div className="about-image-card relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 w-full max-w-md">
                                <img
                                    src={aboutDescription.image}
                                    alt="Ensemble or students"
                                    loading="lazy"
                                    className="w-full h-80 md:h-96 lg:h-[420px] object-cover transform transition-transform duration-700 hover:scale-105"
                                />
                            </div>
                        </motion.div>
                    </div>

                    <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="group relative overflow-hidden bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-md hover:shadow-2xl border border-gray-100 transition-all duration-500 hover:-translate-y-3"
                            >
                                {/* Background Accent */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-purple-100 via-pink-50 to-yellow-50"></div>

                                {/* Icon / Image */}
                                <div className="relative z-10 bg-yellow-400/90 w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-charcoal-900 shadow-md group-hover:scale-110 transition-transform duration-300">
                                    {getIcon(feature.icon)}
                                </div>

                                {/* Title */}
                                <h3 className="relative z-10 text-2xl font-semibold text-charcoal-900 mb-3 group-hover:text-purple-700 transition-colors duration-300">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="relative z-10 text-charcoal-700 leading-relaxed group-hover:text-charcoal-800 transition-colors duration-300">
                                    {feature.description}
                                </p>

                                {/* Decorative bottom line */}
                                <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>


            {/* FEATURED ALUMNI */}

            {/* Featured Alumni Premium */}
            <section className="relative py-24 overflow-hidden" style={{ backgroundColor: "#fdfbe8" }}>
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12 observe-animation">
                        <h2 className="text-4xl md:text-5xl font-bold text-charcoal-900 mb-4">Featured Alumni Success</h2>
                        <p className="text-xl text-charcoal-700">Meet one of our distinguished graduates</p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative bg-white rounded-3xl shadow-2xl overflow-hidden max-w-5xl mx-auto backdrop-blur-md border border-gray-100 observe-animation"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2">
                            {/* Left: Image Spotlight */}
                            <div className="relative p-8 bg-gradient-to-br from-yellow-400 to-yellow-500 flex flex-col justify-center items-center">
                                <div className="relative w-full max-w-md">
                                    <motion.div
                                        whileHover={{ rotate: -1, scale: 1.02 }}
                                        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                                        className="relative rounded-2xl overflow-hidden shadow-2xl transform-gpu"
                                    >
                                        <img
                                            src={featuredAlumni.image}
                                            alt={featuredAlumni.name}
                                            className="w-full h-[420px] object-cover"
                                        />

                                        {/* Spotlight ribbon */}
                                        <div className="absolute top-4 left-4 bg-white/90 text-charcoal-900 px-3 py-1 rounded-full text-sm font-semibold shadow-sm">
                                            Alumni Spotlight
                                        </div>

                                        {/* subtle decorative corner accent */}
                                        <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full bg-white/6 blur-2xl pointer-events-none" />
                                    </motion.div>

                                    {/* small caption */}
                                    <div className="mt-6 text-center">
                                        <h3 className="text-2xl md:text-3xl font-bold text-charcoal-900">{featuredAlumni.name}</h3>
                                        <p className="text-sm md:text-lg text-charcoal-800 font-semibold mt-1">{featuredAlumni.instrument}</p>
                                        {/* <p className="text-sm text-charcoal-700 mt-2">{featuredAlumni.currentPosition}</p> */}
                                    </div>
                                </div>
                            </div>

                            {/* Right: Achievements and Stats */}
                            <div className="p-10 flex flex-col justify-between bg-gradient-to-r from-yellow-100 via-yellow-50 to-white p-6 border-yellow-300">
                                <div>
                                    <div className="flex items-center gap-3 mb-6">
                                        <Trophy className="w-6 h-6 text-yellow-400" />
                                        <h4 className="text-xl font-bold text-charcoal-900">Success Story</h4>
                                    </div>
                                    <p className="text-xl text-charcoal-700 mt-8">{featuredAlumni.currentPosition}</p>

                                </div>

                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section
                className="relative py-24 overflow-hidden"
                style={{ backgroundColor: "#fdfbe8" }}
            >
                {/* Ambient background glows */}
                <div className="pointer-events-none absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-yellow-200/40 blur-[120px]" />
                <div className="pointer-events-none absolute -bottom-32 -right-32 w-[420px] h-[420px] rounded-full bg-amber-200/40 blur-[120px]" />

                <div className="relative z-10 max-w-7xl mx-auto px-6">

                    {/* Heading */}
                    <div className="text-center mb-16 observe-animation">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-charcoal-900 tracking-tight">
                            Our Alumni Network
                        </h2>
                        <p className="mt-4 text-lg md:text-xl text-charcoal-700 max-w-xl mx-auto">
                            A global community of musicians shaping stages worldwide
                        </p>
                    </div>

                    {/* Alumni Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                        {alumniGrid.map((alumni, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                whileHover={{ y: -10 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.06 }}
                                className="group relative rounded-2xl overflow-hidden bg-white/80 backdrop-blur-xl shadow-xl border border-white/40 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-200"
                                aria-label={`${alumni.name} — ${alumni.instrument}`}
                                tabIndex={0}
                            >
                                {/* Spotlight hover glow */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none">
                                    <div className="absolute -inset-1 bg-gradient-to-br from-yellow-300/20 via-transparent to-amber-300/20 blur-lg" />
                                </div>

                                {/* Image */}
                                <div className="relative aspect-square overflow-hidden">
                                    <img
                                        src={alumni.image}
                                        alt={alumni.name}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                    />

                                    {/* Image overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
                                </div>

                                {/* Content */}
                                <div className="relative p-6 text-center">
                                    <h3 className="text-xl font-extrabold text-charcoal-900 mb-1">
                                        {alumni.name}
                                    </h3>

                                    <p className="inline-block text-xs uppercase tracking-widest text-yellow-700 font-bold mb-3">
                                        {alumni.instrument}
                                    </p>

                                    <p className="text-sm text-charcoal-700 leading-relaxed">
                                        {alumni.achievement}
                                    </p>
                                </div>

                                {/* Bottom accent */}
                                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>


            {/* ================================
                VIDEO GALLERY – PRO DESIGN
            ================================= */}
            <section className="py-24 bg-[#fdfbe8]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Heading */}
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                            Moments of Musical Excellence
                        </h2>
                        <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
                            A vibrant gallery showcasing our students’ performances, practice sessions, and live recitals.
                        </p>
                    </div>

                    <section className="mb-24">
                        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <Swiper
                            modules={[Autoplay, Navigation]}
                            loop
                            centeredSlides
                            slidesPerView={1.1}
                            spaceBetween={28}
                            speed={7000}
                            autoplay={{
                                delay: 0,
                                disableOnInteraction: false,
                            }}
                            breakpoints={{
                                640: { slidesPerView: 2.1 },
                                1024: { slidesPerView: 3 },
                            }}
                            onBeforeInit={(swiper) => {
                                // @ts-ignore – Swiper types don't expose this properly
                                swiper.params.navigation.prevEl = prevRef.current;
                                // @ts-ignore
                                swiper.params.navigation.nextEl = nextRef.current;
                            }}
                            navigation={{
                                prevEl: prevRef.current,
                                nextEl: nextRef.current,
                            }}
                            className="premium-gallery"
                            >
                            {images.concat(images).map((img, idx) => (
                                <SwiperSlide key={idx}>
                                <figure className="group relative overflow-hidden rounded-2xl bg-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.25)] transition-all duration-500">
                                    <img
                                    src={img.src}
                                    alt={img.alt}
                                    loading="lazy"
                                    className="w-full h-[280px] object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                                    />
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
                                </figure>
                                </SwiperSlide>
                            ))}
                            </Swiper>
                        </div>
                    </section>

                    {/* VIDEO GALLERY */}
                    <div>
                        {/* <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                            Faculty & Live Recitals
                        </h3> */}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
                            {[
                                {
                                    href: "https://www.youtube.com/watch?v=UQGiSdtEVtg",
                                    image: "/images/alumni/Naren_shankar.png",
                                    alt: "Live Piano Recital",
                                },
                                {
                                    href: "https://www.youtube.com/watch?v=eui1Si04uB0",
                                    image: "/images/alumni/sai_vedant.png",
                                    alt: "Faculty Piano Performance",
                                }
                                ,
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
                                            loading="lazy"
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />

                                        {/* Play Overlay */}
                                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                            <div className="bg-white/20 backdrop-blur-md rounded-full p-5 transition duration-300 group-hover:scale-110">
                                                <svg
                                                    className="w-12 h-12 text-white"
                                                    fill="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path d="M8 5v14l11-7z" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* FINAL CTA */}
            <section className="relative py-24 bg-gradient-to-br from-yellow-400 to-yellow-500 text-center overflow-hidden">
                <div className="relative z-10 max-w-4xl mx-auto px-6 observe-animation">
                    <h2 className="text-4xl md:text-5xl font-bold text-charcoal-900 mb-6">Ready to Begin Your Musical Journey?</h2>
                    {/* <p className="text-xl text-charcoal-800 mb-8">Join hundreds of successful musicians who started their careers at IPCMP</p> */}
                    <motion.div whileHover={{ scale: 1.05 }}>
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 bg-charcoal-900 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-charcoal-800 transition-all duration-300 hover:shadow-xl"
                        >
                            Apply Now
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
