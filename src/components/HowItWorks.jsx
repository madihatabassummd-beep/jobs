import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Search, ClipboardList, CheckCircle } from 'lucide-react';

const steps = [
    {
        number: "01",
        icon: <Calendar className="text-white" size={30} />,
        title: "Book a Consultation",
        desc: "Schedule your free session with our career experts to discuss your aspirations."
    },
    {
        number: "02",
        icon: <Search className="text-white" size={30} />,
        title: "Career Assessment",
        desc: "We evaluate your professional background, goals, and identify key opportunities."
    },
    {
        number: "03",
        icon: <ClipboardList className="text-white" size={30} />,
        title: "Resume & Profile Optimization",
        desc: "We craft and refine your professional documents to make them stand out to recruiters."
    },
    {
        number: "04",
        icon: <CheckCircle className="text-white" size={30} />,
        title: "Apply & Get Hired",
        desc: "Start applying strategically and land interviews with newfound confidence."
    }
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="bg-white">
            <div className="container">
                <div className="section-head">
                    <h2>How It Works</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Our streamlined process is designed to take you from consultation to hired in four simple steps.
                    </p>
                </div>

                <div className="relative">
                    {/* Connecting line for desktop */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0" />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className="text-center"
                            >
                                <div className="relative mb-8 flex justify-center">
                                    <div className="w-20 h-20 bg-primary-deep-blue rounded-full flex items-center justify-center relative z-10 shadow-lg border-4 border-white">
                                        {step.icon}
                                    </div>
                                    <span className="absolute -top-4 -right-4 text-4xl font-bold text-gray-100 z-0">
                                        {step.number}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                                <p className="text-gray-600">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
