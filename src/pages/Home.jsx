import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import HowItWorks from '../components/HowItWorks';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import StrongCTA from '../components/StrongCTA';
import Contact from '../components/Contact';
import FAQ from '../components/FAQ';
import BlogPreview from '../components/BlogPreview';

const Home = () => {
    // Ensure we start at top on load
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const featuredBlogs = [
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
        }
    ];

    return (
        <div className="flex flex-col">
            <Hero />
            <About />
            <Services />
            <HowItWorks />
            <WhyChooseUs />
            <section className="bg-white">
                <div className="container">
                    <div className="section-head">
                        <h2>Latest Insights</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Stay updated with the latest trends in the job market and expert career advice.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {featuredBlogs.map((blog, index) => (
                            <BlogPreview key={index} {...blog} />
                        ))}
                    </div>
                </div>
            </section>
            <Testimonials />
            <FAQ />
            <StrongCTA />
            <Contact />
        </div>
    );
};

export default Home;
