import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import { ArrowLeft } from 'lucide-react';

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="container mx-auto px-6 py-20 text-center animate-fade-in">
        <h1 className="text-4xl font-bold font-heading text-brand-text-light dark:text-brand-text-dark">Post Not Found</h1>
        <p className="mt-4 text-lg text-brand-text-light/80 dark:text-brand-text-dark/80">Sorry, we couldn't find the blog post you're looking for.</p>
        <Link to="/blog" className="mt-8 inline-flex items-center gap-2 text-brand-primary font-semibold hover:underline">
            <ArrowLeft size={16} />
            Back to Blog
        </Link>
      </div>
    );
  }

  // Split content into paragraphs for better formatting, assuming paragraphs are separated by double newlines.
  const paragraphs = post.content.split(/\n\s*\n/).map(p => p.trim()).filter(p => p.length > 0);

  return (
    <div className="animate-fade-in">
      <div className="container mx-auto px-6 py-12 md:py-20">
        <div className="max-w-3xl mx-auto">
          <Link to="/blog" className="inline-flex items-center gap-2 text-brand-primary hover:text-brand-secondary font-semibold transition-colors mb-8">
            <ArrowLeft size={16} />
            Back to all articles
          </Link>
          
          <article>
            <p className="text-brand-primary font-semibold uppercase tracking-wide">{post.category}</p>
            <h1 className="mt-2 text-3xl md:text-4xl font-heading font-bold text-brand-text-light dark:text-brand-text-dark">{post.title}</h1>
            
            <img src={post.image} alt={post.title} className="w-full h-auto object-cover rounded-xl my-8 shadow-lg" />

            <div className="text-lg leading-relaxed text-brand-text-light/90 dark:text-brand-text-dark/90 space-y-6">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;
