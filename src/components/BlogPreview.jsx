import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const BlogPreview = ({ image, title, excerpt, date, author }) => {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-100 group"
        >
            <div className="h-56 overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
            </div>
            <div className="p-8">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                        <Calendar size={14} className="text-accent-teal" />
                        <span>{date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <User size={14} className="text-accent-teal" />
                        <span>{author}</span>
                    </div>
                </div>
                <h3 className="text-xl font-bold mb-4 text-primary-deep-blue line-clamp-2">
                    {title}
                </h3>
                <p className="text-gray-600 mb-6 line-clamp-3">
                    {excerpt}
                </p>
                <Link
                    to="/blog"
                    className="flex items-center gap-2 text-accent-orange font-bold hover:gap-3 transition-all"
                >
                    Read Full Article <ArrowRight size={18} />
                </Link>
            </div>
        </motion.div>
    );
};

export default BlogPreview;
