import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';

const BlogPage: React.FC = () => {
    return (
        <div className="animate-fade-in">
            {/* Header Section */}
            <section className="py-20 text-center bg-brand-background dark:bg-brand-dark-bg">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">Brenda’s Corner</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-brand-text-light/80 dark:text-brand-text-dark/80">
                        Insights on productivity, efficiency, and entrepreneurship to help you work smarter, not harder.
                    </p>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {BLOG_POSTS.map((post, index) => (
                            <div key={index} className="bg-brand-white dark:bg-brand-dark-card rounded-xl shadow-lg overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                                <Link to={`/blog/${post.slug}`} className="block">
                                    <img src={post.image} alt={post.title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
                                    <div className="p-6">
                                        <p className="text-sm font-semibold text-brand-primary">{post.category}</p>
                                        <h3 className="mt-2 text-xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark group-hover:text-brand-primary transition-colors duration-300">{post.title}</h3>
                                        <p className="mt-3 text-brand-text-light/80 dark:text-brand-text-dark/80 text-sm">{post.excerpt}</p>
                                        <p className="mt-4 text-sm font-bold text-brand-primary group-hover:underline">Read More →</p>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BlogPage;