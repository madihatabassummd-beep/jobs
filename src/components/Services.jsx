import React from 'react';
import { motion } from 'framer-motion';
import {
    FileText,
    Users,
    Search,
    MessageSquare,
    Target,
    TrendingUp
} from 'lucide-react';

const services = [
    {
        icon: <Search className="text-accent-orange" size={32} />,
        title: "Job Application Support",
        desc: "We guide you through domestic and international job applications with optimized documents and strategic targeting."
    },
    {
        icon: <FileText className="text-accent-orange" size={32} />,
        title: "Resume & CV Writing",
        desc: "Professionally written, ATS-optimized resumes that highlight your strengths and achievements."
    },
    {
        icon: <Users className="text-accent-orange" size={32} />,
        title: "Career Consultation",
        desc: "Personalized one-on-one sessions to define career direction and action steps."
    },
    {
        icon: <MessageSquare className="text-accent-orange" size={32} />,
        title: "Interview Coaching",
        desc: "Mock interviews and confidence training to help you perform at your best."
    },
    {
        icon: <Target className="text-accent-orange" size={32} />,
        title: "Skill Development Guidance",
        desc: "Identify skill gaps and receive tailored learning recommendations."
    },
    {
        icon: <TrendingUp className="text-accent-orange" size={32} />,
        title: "LinkedIn Profile Optimization",
        desc: "Professional LinkedIn branding to increase visibility and recruiter engagement."
    }
];

const Services = () => {
    return (
        <section id="services" className="bg-light-gray">
            <div className="container">
                <div className="section-head">
                    <h2>Our Expert Services</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Comprehensive career solutions tailored to your unique goals, helping you stand out in competitive job markets.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-white p-8 rounded-xl shadow-soft border border-transparent hover:border-accent-teal/20 transition-all cursor-default"
                        >
                            <div className="mb-6 bg-accent-orange/10 w-16 h-16 flex items-center justify-center rounded-lg">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4 text-primary-deep-blue">{service.title}</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {service.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
