import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    const scrollToContact = () => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-primary-deep-blue">
            {/* Background with overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-deep-blue via-primary-deep-blue/90 to-transparent z-10" />
                <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80"
                    alt="Modern Office"
                    className="w-full h-full object-cover opacity-30"
                />
            </div>

            <div className="container relative z-20">
                <div className="max-w-2xl text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-6xl font-bold leading-tight mb-6"
                    >
                        Your Career Starts with the <span className="text-accent-orange">Right Guidance</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-300 mb-10"
                    >
                        Expert Job Consulting, Resume Building & Career Support to Help You Land Your Dream Job.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4 mb-12"
                    >
                        <button
                            onClick={scrollToContact}
                            className="btn btn-primary flex items-center justify-center gap-2"
                        >
                            Book Free Consultation <ArrowRight size={20} />
                        </button>
                        <button className="btn btn-outline">
                            Get Started
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                    >
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                            <CheckCircle className="text-accent-teal" size={18} />
                            <span>Personalized Strategy</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                            <CheckCircle className="text-accent-teal" size={18} />
                            <span>Expert Resume Support</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                            <CheckCircle className="text-accent-teal" size={18} />
                            <span>Global Application Help</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
