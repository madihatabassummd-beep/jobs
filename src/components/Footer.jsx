import React from 'react';
import { Mail, Phone, Linkedin, Instagram, Briefcase, ChevronRight } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary-deep-blue text-white pt-16 pb-8">
            <div className="container grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="bg-white p-2 rounded-lg">
                            <Briefcase className="text-primary-deep-blue" size={20} />
                        </div>
                        <span className="text-2xl font-bold italic">JobCons</span>
                    </div>
                    <p className="text-gray-400 mb-6">
                        Empowering your career journey with expert consulting, professional resume building, and strategic job application support.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-accent-orange transition-colors">
                            <Linkedin size={20} />
                        </a>
                        <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-accent-orange transition-colors">
                            <Instagram size={20} />
                        </a>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-6">Quick Links</h3>
                    <ul className="space-y-4">
                        <li><a href="/" className="text-gray-400 hover:text-white flex items-center gap-2"><ChevronRight size={16} /> Home</a></li>
                        <li><a href="/#about" className="text-gray-400 hover:text-white flex items-center gap-2"><ChevronRight size={16} /> About Us</a></li>
                        <li><a href="/#services" className="text-gray-400 hover:text-white flex items-center gap-2"><ChevronRight size={16} /> Services</a></li>
                        <li><a href="/blog" className="text-gray-400 hover:text-white flex items-center gap-2"><ChevronRight size={16} /> Blog</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-6">Our Services</h3>
                    <ul className="space-y-4">
                        <li><a href="/#services" className="text-gray-400 hover:text-white flex items-center gap-2"><ChevronRight size={16} /> Resume Writing</a></li>
                        <li><a href="/#services" className="text-gray-400 hover:text-white flex items-center gap-2"><ChevronRight size={16} /> Career Coaching</a></li>
                        <li><a href="/#services" className="text-gray-400 hover:text-white flex items-center gap-2"><ChevronRight size={16} /> Interview Prep</a></li>
                        <li><a href="/#services" className="text-gray-400 hover:text-white flex items-center gap-2"><ChevronRight size={16} /> LinkedIn Optimization</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-6">Contact Us</h3>
                    <ul className="space-y-4">
                        <li className="flex items-center gap-3 text-gray-400">
                            <Mail className="text-accent-orange" size={20} />
                            <a href="mailto:support@jobcons.com" className="hover:text-white">support@jobcons.com</a>
                        </li>
                        <li className="flex items-center gap-3 text-gray-400">
                            <Phone className="text-accent-orange" size={20} />
                            <span>+1 (555) 123-4567</span>
                        </li>
                    </ul>
                    <div className="mt-8">
                        <h4 className="font-semibold mb-4">Stay Informed</h4>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="bg-white/10 border-none p-3 rounded-l-md w-full focus:ring-1 focus:ring-accent-orange outline-none text-white"
                            />
                            <button className="bg-accent-orange px-4 rounded-r-md hover:bg-orange-600 transition-colors">
                                Join
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/10 pt-8 text-center text-gray-500 container">
                <p>&copy; {new Date().getFullYear()} JobCons consulting. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
