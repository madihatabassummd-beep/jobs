import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Sarah M.",
        role: "Marketing Executive",
        content: "JobCons transformed my resume and helped me secure interviews within weeks. Their strategic approach to job applications is a game-changer.",
        rating: 5
    },
    {
        name: "David R.",
        role: "Software Developer",
        content: "The interview coaching gave me the confidence I needed to get hired. They don't just tell you what to say; they help you understand your own value.",
        rating: 5
    },
    {
        name: "Elena P.",
        role: "Fresh Graduate",
        content: "As a new graduate, I was lost in the job market. JobCons provided a clear roadmap and a professional LinkedIn profile that recruiters actually noticed.",
        rating: 5
    }
];

const Testimonials = () => {
    const [index, setIndex] = useState(0);

    const next = () => {
        setIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prev = () => {
        setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section id="testimonials" className="bg-white overflow-hidden">
            <div className="container">
                <div className="section-head">
                    <h2>Client Success Stories</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Don't just take our word for it. Hear from the professionals we've helped launch into their dream careers.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto relative">
                    <button
                        onClick={prev}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 md:-translate-x-12 z-10 bg-white p-3 rounded-full shadow-lg hover:text-accent-orange transition-colors"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    <button
                        onClick={next}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 md:translate-x-12 z-10 bg-white p-3 rounded-full shadow-lg hover:text-accent-orange transition-colors"
                    >
                        <ChevronRight size={24} />
                    </button>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.5 }}
                            className="bg-light-gray p-12 rounded-3xl relative"
                        >
                            <Quote className="absolute top-10 right-10 text-accent-teal/10" size={100} />

                            <div className="flex gap-1 mb-6">
                                {[...Array(testimonials[index].rating)].map((_, i) => (
                                    <Star key={i} className="text-accent-orange fill-accent-orange" size={20} />
                                ))}
                            </div>

                            <p className="text-2xl italic text-primary-deep-blue mb-8 leading-relaxed relative z-10">
                                "{testimonials[index].content}"
                            </p>

                            <div>
                                <h4 className="font-bold text-xl">{testimonials[index].name}</h4>
                                <p className="text-gray-500">{testimonials[index].role}</p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    <div className="flex justify-center gap-2 mt-8">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setIndex(i)}
                                className={`w-3 h-3 rounded-full transition-all ${index === i ? 'bg-accent-orange w-8' : 'bg-gray-300'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
