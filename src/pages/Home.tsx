// src/components/Home.tsx
import { Link } from 'react-router-dom';
import { Award, Music, Briefcase, ArrowRight, Star, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import contentData from '../data/content.json';

export default function Home() {
    const { hero, features, featuredAlumni, alumniGrid, aboutDescription } = contentData;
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

    // framer-motion variants
    // const containerVariants = {
    //     hidden: {},
    //     visible: { transition: { staggerChildren: 0.12 } },
    // };
    // const cardVariant = {
    //     hidden: { opacity: 0, y: 18, scale: 0.98 },
    //     visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
    // };
    const featuresContainerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06 } },
    };

    const featureCardVariant = {
    hidden: { opacity: 0, y: 18, scale: 0.995 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
    };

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

                {/* gradient overlay */}
                {/* <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-yellow-50 mix-blend-multiply pointer-events-none" /> */}

                {/* subtle blurred piano texture layer */}
                {/* <div className="absolute inset-0 bg-[url('/images/piano-texture.png')] bg-center bg-cover opacity-10 blur-sm pointer-events-none" /> */}

                {/* content */}
                <div className="relative z-20 max-w-6xl mx-auto px-6 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 36 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                        className="text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-md text-white"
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
                    <p className="text-lg text-charcoal-700">Meet one of our distinguished graduates</p>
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
                            <p className="text-sm text-charcoal-700 mt-2">{featuredAlumni.currentPosition}</p>
                            </div>
                        </div>
                        </div>

                        {/* Right: Achievements and Stats */}
                        <div className="p-10 flex flex-col justify-between bg-gradient-to-r from-yellow-100 via-yellow-50 to-white p-6 border-yellow-300">
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                <Trophy className="w-6 h-6 text-yellow-400" />
                                <h4 className="text-xl font-bold text-charcoal-900">Achievements</h4>
                                </div>

                                <motion.ul
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
                                className="space-y-4"
                                >
                                {featuredAlumni.achievements.map((a, i) => (
                                    <motion.li
                                    key={i}
                                    variants={{ hidden: { opacity: 0, x: -12 }, visible: { opacity: 1, x: 0, transition: { duration: 0.45 } } }}
                                    className="flex gap-3 items-start"
                                    >
                                    <span className="flex-shrink-0 mt-0.5">
                                        <Star className="w-5 h-5 text-yellow-400" />
                                    </span>
                                    <span className="text-charcoal-700 leading-relaxed">{a}</span>
                                    </motion.li>
                                ))}
                                </motion.ul>
                            </div>

                        </div>
                    </div>
                    </motion.div>
                </div>
            </section>

            {/* <section className="relative py-20 bg-white overflow-hidden"> */}
            <section className="relative py-20 overflow-hidden" style={{ backgroundColor: "#fdfbe8" }}>
                <div className="relative z-10 max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12 observe-animation">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-charcoal-900">Our Alumni Network</h2>
                    <p className="text-lg text-charcoal-700">Join a community of musicians performing worldwide</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {alumniGrid.map((alumni, i) => (
                        <motion.div
                        key={i}
                        whileHover={{ y: -6, scale: 1.02 }}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.06 }}
                        className="alumni-card group relative rounded-xl overflow-hidden border-2 border-transparent bg-white shadow-lg transition-all duration-300 transform will-change-transform hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.01] hover:border-yellow-400 focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-200 observe-animation"
                        aria-label={`${alumni.name} — ${alumni.instrument}`}
                        tabIndex={0}
                        >
                        {/* top accent bar that appears on hover */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                        <div className="aspect-square overflow-hidden bg-gray-50">
                            <img
                            src={alumni.image}
                            alt={alumni.name}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                        </div>

                        <div className="p-6 text-center">
                            <h3 className="text-xl font-bold text-charcoal-900 mb-1">{alumni.name}</h3>
                            <p className="text-sm text-yellow-600 font-semibold mb-2">{alumni.instrument}</p>
                            <p className="text-sm text-charcoal-700">{alumni.achievement}</p>
                        </div>
                        </motion.div>
                    ))}
                    </div>
                </div>
            </section>


            {/* FINAL CTA */}
            <section className="relative py-24 bg-gradient-to-br from-yellow-400 to-yellow-500 text-center overflow-hidden">
                <div className="relative z-10 max-w-4xl mx-auto px-6 observe-animation">
                    <h2 className="text-4xl md:text-5xl font-bold text-charcoal-900 mb-6">Ready to Begin Your Musical Journey?</h2>
                    <p className="text-xl text-charcoal-800 mb-8">Join hundreds of successful musicians who started their careers at IPCMP</p>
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
