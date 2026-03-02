import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    {
        question: "Do you help with international job applications?",
        answer: "Yes, we support both domestic and international job markets. Our experts have experience with global hiring trends and can help you tailor your documents for specific regions."
    },
    {
        question: "Is the consultation free?",
        answer: "Yes, your first consultation is completely free. It's a risk-free way to discuss your career goals and see how we can help you achieve them."
    },
    {
        question: "How long does resume writing take?",
        answer: "Typically 3–5 business days. We ensure quality and ATS-optimization for every document we produce."
    },
    {
        question: "What is ATS-optimization?",
        answer: "ATS stands for Applicant Tracking System. Most large companies use these to filter resumes. We optimize your resume with relevant keywords and formatting so it passes these systems successfully."
    }
];

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggle = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section id="faq" className="bg-light-gray">
            <div className="container">
                <div className="section-head">
                    <h2>Frequently Asked Questions</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Find answers to common questions about our services and process.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <button
                                onClick={() => toggle(index)}
                                className="w-full flex items-center justify-between p-6 text-left"
                            >
                                <span className="text-lg font-bold text-primary-deep-blue">{faq.question}</span>
                                <div className={`p-1 rounded-full transition-colors ${activeIndex === index ? 'bg-accent-orange text-white' : 'bg-gray-100 text-gray-500'}`}>
                                    {activeIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                                </div>
                            </button>

                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-6 text-gray-600 border-t border-gray-50 pt-4">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
