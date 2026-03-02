import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Users, DollarSign, Headset } from 'lucide-react';

const features = [
    {
        icon: <ShieldCheck className="text-accent-teal" size={24} />,
        title: "Personalized Career Strategy",
        desc: "Tailored action plans designed specifically for your unique industry and career goals."
    },
    {
        icon: <Award className="text-accent-teal" size={24} />,
        title: "Industry Expert Consultants",
        desc: "Work with professionals who have deep insights into modern hiring practices."
    },
    {
        icon: <Users className="text-accent-teal" size={24} />,
        title: "High Success Rate",
        desc: "Join hundreds of successful clients who have landed their dream roles through our guidance."
    },
    {
        icon: <DollarSign className="text-accent-teal" size={24} />,
        title: "Affordable Pricing",
        desc: "Premium career services made accessible with transparent and competitive pricing."
    },
    {
        icon: <Headset className="text-accent-teal" size={24} />,
        title: "Ongoing Support",
        desc: "We stay with you throughout your journey, from application to successful onboarding."
    }
];

const WhyChooseUs = () => {
    return (
        <section id="why-choose-us" className="bg-light-gray overflow-hidden">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl font-bold mb-6 text-primary-deep-blue">Why Choose JobCons?</h2>
                        <p className="text-lg text-gray-600 mb-10">
                            We don't just fix resumes; we build careers. Our holistic approach ensures you're not just ready for the job, but ready to excel in it.
                        </p>

                        <div className="space-y-8">
                            {features.map((feature, index) => (
                                <div key={index} className="flex gap-4">
                                    <div className="flex-shrink-0 mt-1">
                                        <div className="bg-white p-3 rounded-lg shadow-sm">
                                            {feature.icon}
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-xl text-primary-deep-blue mb-1">{feature.title}</h4>
                                        <p className="text-gray-600">{feature.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="hidden lg:block bg-primary-deep-blue rounded-3xl p-12 text-white relative"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <ShieldCheck size={200} />
                        </div>

                        <div className="relative z-10 text-center">
                            <h3 className="text-3xl font-bold mb-8">Our Impact by the Numbers</h3>
                            <div className="grid grid-cols-1 gap-12">
                                <div>
                                    <p className="text-6xl font-bold text-accent-orange mb-2">500+</p>
                                    <p className="text-xl text-gray-300">Clients Guided Successfully</p>
                                </div>
                                <div className="w-16 h-1 bg-white/20 mx-auto" />
                                <div>
                                    <p className="text-6xl font-bold text-accent-orange mb-2">95%</p>
                                    <p className="text-xl text-gray-300">Client Satisfaction Rate</p>
                                </div>
                                <div className="w-16 h-1 bg-white/20 mx-auto" />
                                <div>
                                    <p className="text-6xl font-bold text-accent-orange mb-2">350+</p>
                                    <p className="text-xl text-gray-300">ATS Resumes Crafted</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
