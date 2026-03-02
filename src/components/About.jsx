import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="bg-white overflow-hidden">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="relative">
                            <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent-teal/10 rounded-full z-0" />
                            <img
                                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80"
                                alt="Professional Coaching"
                                className="rounded-2xl shadow-xl relative z-10 w-full"
                            />
                            <div className="absolute -bottom-6 -right-6 bg-primary-deep-blue text-white p-6 rounded-xl shadow-lg z-20 hidden md:block">
                                <p className="text-3xl font-bold text-accent-orange">10+</p>
                                <p className="text-sm">Years of Experience</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl font-bold mb-6 relative inline-block">
                            About JobCons
                            <span className="absolute -bottom-2 left-0 w-16 h-1 bg-accent-orange rounded" />
                        </h2>
                        <p className="text-lg text-gray-600 mb-6">
                            JobCons is dedicated to helping individuals achieve their career goals through personalized guidance, professional resume services, and strategic job application support.
                        </p>
                        <p className="text-lg text-gray-600 mb-8">
                            We support students, graduates, and professionals in navigating competitive job markets both domestically and internationally. Our mission is to bridge the gap between talent and opportunity.
                        </p>

                        <div className="grid grid-cols-2 gap-6 mb-8">
                            <div>
                                <h4 className="font-bold text-xl text-primary-deep-blue mb-1">95%</h4>
                                <p className="text-sm text-gray-500">Success Rate</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-xl text-primary-deep-blue mb-1">500+</h4>
                                <p className="text-sm text-gray-500">Clients Guided</p>
                            </div>
                        </div>

                        <button className="btn btn-primary">Learn More About Us</button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
