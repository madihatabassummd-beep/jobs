import React, { useEffect } from 'react';
import BlogPreview from '../components/BlogPreview';

const Blog = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const allBlogs = [
        {
            image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80",
            title: "Top Resume Mistakes to Avoid in 2026",
            excerpt: "Even experienced professionals make these common errors. Learn how to optimize your resume for modern ATS systems and human recruiters.",
            date: "Oct 24, 2025",
            author: "Admin"
        },
        {
            image: "https://images.unsplash.com/photo-1565688534245-05d6b5be184a?auto=format&fit=crop&q=80",
            title: "How to Prepare for Behavioral Interviews",
            excerpt: "Master the STAR method and learn how to showcase your soft skills through powerful storytelling during your next interview.",
            date: "Oct 18, 2025",
            author: "Career Coach"
        },
        {
            image: "https://images.unsplash.com/photo-1486312338219-ce68d216f44d?auto=format&fit=crop&q=80",
            title: "In-Demand Skills for the 2026 Job Market",
            excerpt: "Stay ahead of the curve. We analyze emerging trends to help you identify the technical and interpersonal skills most valued by employers.",
            date: "Oct 12, 2025",
            author: "Admin"
        },
        {
            image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80",
            title: "LinkedIn Profile Optimization Strategies",
            excerpt: "Your LinkedIn profile is your digital business card. Learn how to optimize your headline, about section, and experience to attract recruiters.",
            date: "Oct 05, 2025",
            author: "Admin"
        },
        {
            image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80",
            title: "Navigating International Job Applications",
            excerpt: "Applying for jobs abroad requires a different strategy. We break down the essentials for crossing borders with your career.",
            date: "Sep 28, 2025",
            author: "Global Expert"
        },
        {
            image: "https://images.unsplash.com/photo-1454165833762-02c39cad24d5?auto=format&fit=crop&q=80",
            title: "The Power of Professional Networking",
            excerpt: "80% of jobs are never advertised. Discover how to build and leverage a professional network that opens doors to hidden opportunities.",
            date: "Sep 20, 2025",
            author: "Admin"
        }
    ];

    return (
        <div className="pt-32 pb-20 bg-light-gray min-h-screen">
            <div className="container">
                <div className="max-w-3xl mb-16">
                    <h1 className="text-5xl font-bold mb-6 text-primary-deep-blue">Journal & Insights</h1>
                    <p className="text-xl text-gray-600">
                        Expert advice, industry trends, and strategic guides to help you navigate your career journey with confidence.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {allBlogs.map((blog, index) => (
                        <BlogPreview key={index} {...blog} />
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <button className="btn btn-primary px-12">Load More Articles</button>
                </div>
            </div>
        </div>
    );
};

export default Blog;
