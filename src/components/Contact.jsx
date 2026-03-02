import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle2 } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        console.log('Form data:', formData);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <section id="contact" className="bg-white">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl font-bold mb-6">Let's Talk About Your Career</h2>
                        <p className="text-lg text-gray-600 mb-10">
                            Have questions or ready to get started? Fill out the form and our team will get back to you within 24 hours.
                        </p>

                        <div className="space-y-6 mb-12">
                            <div className="flex items-center gap-6">
                                <div className="bg-light-gray p-4 rounded-xl text-accent-orange">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Email us at</p>
                                    <p className="text-xl font-bold text-primary-deep-blue">support@jobcons.com</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="bg-light-gray p-4 rounded-xl text-accent-orange">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Call/WhatsApp</p>
                                    <p className="text-xl font-bold text-primary-deep-blue">+1 (555) 123-4567</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 bg-primary-deep-blue text-white rounded-3xl">
                            <h4 className="text-xl font-bold mb-4">Why consult with us?</h4>
                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <CheckCircle2 className="text-accent-teal flex-shrink-0" size={20} />
                                    <span>Free initial assessment of your career goals</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="text-accent-teal flex-shrink-0" size={20} />
                                    <span>Personalized roadmap to your dream job</span>
                                </li>
                                <li className="flex gap-3">
                                    <CheckCircle2 className="text-accent-teal flex-shrink-0" size={20} />
                                    <span>No obligation to continue after the first call</span>
                                </li>
                            </ul>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-light-gray p-10 rounded-3xl shadow-soft"
                    >
                        {submitted ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-20">
                                <div className="w-20 h-20 bg-accent-teal/20 text-accent-teal rounded-full flex items-center justify-center mb-6">
                                    <CheckCircle2 size={40} />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                                <p className="text-gray-600">
                                    Thank you for reaching out. A career consultant will contact you shortly.
                                </p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="mt-8 text-accent-orange font-bold"
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="John Doe"
                                            className="w-full p-4 rounded-xl border-none focus:ring-2 focus:ring-accent-orange outline-none bg-white"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="john@example.com"
                                            className="w-full p-4 rounded-xl border-none focus:ring-2 focus:ring-accent-orange outline-none bg-white"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="+1 (234) 567-890"
                                            className="w-full p-4 rounded-xl border-none focus:ring-2 focus:ring-accent-orange outline-none bg-white"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Service Needed</label>
                                        <select
                                            name="service"
                                            required
                                            value={formData.service}
                                            onChange={handleChange}
                                            className="w-full p-4 rounded-xl border-none focus:ring-2 focus:ring-accent-orange outline-none bg-white"
                                        >
                                            <option value="">Select Service</option>
                                            <option value="resume">Resume Writing</option>
                                            <option value="coaching">Career coaching</option>
                                            <option value="interview">Interview Prep</option>
                                            <option value="linkedin">LinkedIn Optimization</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                                    <textarea
                                        name="message"
                                        required
                                        rows="4"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell us a bit about your goals..."
                                        className="w-full p-4 rounded-xl border-none focus:ring-2 focus:ring-accent-orange outline-none bg-white resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-full py-4 flex items-center justify-center gap-2"
                                >
                                    Send Message <Send size={20} />
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
