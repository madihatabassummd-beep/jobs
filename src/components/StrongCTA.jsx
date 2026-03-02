import React from 'react';
import { motion } from 'framer-motion';

const StrongCTA = () => {
    const scrollToContact = () => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="bg-primary-deep-blue py-20 relative overflow-hidden">
            {/* Decorative background circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-orange/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-teal/5 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="container relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-3xl mx-auto"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Ready to Take the Next Step in Your Career?
                    </h2>
                    <p className="text-xl text-gray-300 mb-10">
                        Your dream job is closer than you think. Let our experts guide you to professional success.
                    </p>
                    <button
                        onClick={scrollToContact}
                        className="btn btn-primary text-xl px-10 py-5 transition-transform hover:scale-105"
                    >
                        Schedule Your Free Consultation
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default StrongCTA;
