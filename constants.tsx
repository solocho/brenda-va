
import React from 'react';
import { Archive, Calendar, MessageSquare, BarChart2, Zap, Search, PenTool, Users, Settings } from 'lucide-react';
// FIX: Import BlogPost type to define the BLOG_POSTS constant.
import type { Service, Testimonial, TimelineEvent, BlogPost } from './types';

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Work With Me', path: '/work-with-me' },
];

export const SERVICES_OVERVIEW: Service[] = [
  {
    icon: <Archive size={32} className="text-brand-primary" />,
    title: 'Admin & Inbox Management',
    description: 'Keep your digital workspace tidy and your communications streamlined. Never miss an important email again.',
  },
  {
    icon: <Calendar size={32} className="text-brand-primary" />,
    title: 'Calendar Scheduling',
    description: 'Effortless appointment setting and schedule management to free up your time for what matters most.',
  },
  {
    icon: <MessageSquare size={32} className="text-brand-primary" />,
    title: 'Social Media Support',
    description: 'Consistent and engaging social media presence without the day-to-day hassle of posting and replying.',
  },
  {
    icon: <Users size={32} className="text-brand-primary" />,
    title: 'Customer Support',
    description: 'Provide timely and empathetic responses to your clients, building loyalty and satisfaction.',
  },
  {
    icon: <Search size={32} className="text-brand-primary" />,
    title: 'Research & Data Entry',
    description: 'Accurate and efficient data handling, from market research to organizing spreadsheets.',
  },
];

export const ALL_SERVICES: Service[] = [
    ...SERVICES_OVERVIEW,
    {
      icon: <Zap size={32} className="text-brand-primary" />,
      title: 'Automation Setup',
      description: 'Implement smart workflows using tools like n8n and Zapier to automate repetitive tasks and boost your productivity.',
    },
    {
      icon: <PenTool size={32} className="text-brand-primary" />,
      title: 'Content Repurposing',
      description: 'Turn your existing content into fresh formats for different platforms, maximizing your reach and impact.',
    },
    {
      icon: <BarChart2 size={32} className="text-brand-primary" />,
      title: 'Basic Reporting',
      description: 'Get clear, concise reports on key metrics for your business, helping you make data-driven decisions.',
    }
];

// FIX: Define and export TIMELINE_EVENTS to resolve import error in AboutPage.tsx.
export const TIMELINE_EVENTS: TimelineEvent[] = [
    {
        year: "2018",
        title: "Started as an Executive Assistant",
        description: "Began my journey in the corporate world, mastering the art of organization and high-level support for top executives."
    },
    {
        year: "2020",
        title: "Transitioned to Virtual Assistance",
        description: "Took my skills remote, embracing the flexibility and challenge of supporting multiple clients across different industries."
    },
    {
        year: "2022",
        title: "Went Full-Time Freelance",
        description: "Established my own VA business, focusing on providing dedicated, personalized support to entrepreneurs and small business owners."
    },
    {
        year: "Today",
        title: "Partnering for Growth",
        description: "Continuously learning and expanding my skill set to help my clients scale their businesses and achieve their goals."
    }
];


export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Brenda transformed my chaotic workflow into a well-oiled machine. Her attention to detail is unmatched. I finally have time to focus on growth!",
    name: "Aisha Mohammed",
    title: "Founder, Bloom Creatives",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1",
  },
  {
    quote: "Working with Brenda has been a game-changer. She's proactive, reliable, and incredibly organized. My business wouldn't be the same without her.",
    name: "David Chen",
    title: "CEO, TechSavvy Solutions",
    avatar: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1",
  },
  {
    quote: "I was drowning in admin tasks before Brenda. Now, my calendar is clear, my inbox is at zero, and my stress levels are way down. Highly recommend!",
    name: "Fatima Jalloh",
    title: "E-commerce Store Owner",
    avatar: "https://images.pexels.com/photos/3775131/pexels-photo-3775131.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1",
  },
];

export const TECH_STACK = [
  { name: 'Google Workspace', description: 'Docs, Sheets, Slides, Drive, Meet' },
  { name: 'Microsoft Office', description: 'Word, Excel, PowerPoint, Outlook' },
  { name: 'Asana', description: 'Project & Task Management' },
  { name: 'Trello', description: 'Visual Project Boards' },
  { name: 'Slack', description: 'Team Communication' },
  { name: 'Calendly', description: 'Automated Scheduling' },
  { name: 'Squarespace', description: 'Website Management' },
  { name: 'n8n / Zapier', description: 'Workflow Automation' },
];

// FIX: Define and export BLOG_POSTS to resolve import errors in BlogPage.tsx and BlogPostPage.tsx.
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: '5-signs-you-need-a-virtual-assistant',
    title: '5 Signs You\'re Ready to Hire a Virtual Assistant',
    category: 'Productivity',
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600',
    excerpt: 'Feeling overwhelmed? Juggling too many tasks? It might be time to bring in some help. Discover the key indicators that you\'re ready to delegate.',
    content: `If your to-do list is a mile long and you find yourself working late into the night, you're not alone. Many entrepreneurs reach a point where they simply can't do it all themselves. Hiring a Virtual Assistant (VA) can be a game-changer, freeing up your time to focus on the high-impact activities that grow your business.

But how do you know when it's the right time? Here are five key signs that you're ready to delegate and partner with a VA. From missing important deadlines to feeling constantly stressed, these indicators suggest that professional support could be the key to your next level of success.`
  },
  {
    slug: 'mastering-inbox-zero',
    title: 'How to Master Inbox Zero and Reclaim Your Sanity',
    category: 'Organization',
    image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=600',
    excerpt: 'An overflowing inbox can be a major source of stress. Learn practical, actionable steps to conquer email clutter and achieve the elusive "inbox zero".',
    content: `Is your email inbox a source of constant anxiety? You're not alone. The dream of "inbox zero" feels unattainable for many, but with the right strategies, it's entirely possible. The key isn't just about deleting emails; it's about creating a system that works for you.

Start by setting aside specific times to check your email, rather than being reactive all day. Use folders, labels, and filters to automatically sort incoming messages. Unsubscribe aggressively from newsletters you don't read. By implementing these simple habits, you can transform your inbox from a source of stress into a powerful tool for productivity.`
  },
  {
    slug: 'top-tools-for-remote-collaboration',
    title: 'My Top 5 Tools for Seamless Remote Collaboration',
    category: 'Tools & Tech',
    image: 'https://images.pexels.com/photos/5926393/pexels-photo-5926393.jpeg?auto=compress&cs=tinysrgb&w=600',
    excerpt: 'Working with a remote team requires the right set of tools. Here are my tried-and-true favorites for communication, project management, and staying in sync.',
    content: `In today's remote-first world, having the right technology stack is crucial for effective collaboration. As a VA, I rely on a handful of tools to keep projects on track and communication flowing smoothly with my clients.

My go-to project management tool is Trello for its visual simplicity. For communication, Slack is indispensable for quick chats and updates. When it comes to scheduling, nothing beats Calendly for eliminating back-and-forth emails. Google Workspace is the foundation for document sharing and collaboration, and Loom is fantastic for creating quick video tutorials. These tools form the backbone of an efficient remote partnership.`
  },
];