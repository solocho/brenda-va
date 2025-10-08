# Brenda Callen - Virtual Assistant Website Documentation

Welcome to the documentation for your virtual assistant portfolio website. This guide provides an overview of the project structure, how to customize content, and other essential information for managing your site.

## Table of Contents

1.  [Project Overview](#project-overview)
2.  [Technology Stack](#technology-stack)
3.  [Folder Structure](#folder-structure)
4.  [Customizing Your Website](#customizing-your-website)
    *   [Updating Text & Images](#updating-text--images)
    *   [Managing Navigation Links](#managing-navigation-links)
    *   [Editing Services](#editing-services)
    *   [Changing Testimonials](#changing-testimonials)
    *   [Managing Blog Posts](#managing-blog-posts)
    *   [Customizing Theme & Colors](#customizing-theme--colors)
5.  [Connecting n8n Automations](#connecting-n8n-automations)

---

## 1. Project Overview

This is a modern, responsive, and conversion-focused portfolio website built with React. It's designed to showcase your virtual assistant services, build trust with potential clients, and generate leads through contact forms, a blog, and an AI-powered chat assistant.

## 2. Technology Stack

*   **Frontend Framework:** [React](https://reactjs.org/)
*   **Routing:** [React Router](https://reactrouter.com/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **Icons:** [Lucide React](https://lucide.dev/)
*   **AI Chat:** Powered by an external service (like n8n) connected via webhook.

## 3. Folder Structure

The project is organized into several key directories:

```
/
├── components/       # Reusable UI components (Header, Footer, Button, etc.)
├── contexts/         # React Context for global state (e.g., ThemeContext)
├── hooks/            # Custom React hooks (e.g., useTheme)
├── pages/            # Top-level page components (HomePage, AboutPage, BlogPage, etc.)
├── services/         # Logic for communicating with external APIs (e.g., geminiService.ts for the AI chat)
├── App.tsx           # Main application component, handles routing
├── constants.tsx     # Centralized file for website content (services, testimonials, links, blog posts)
├── index.html        # The main HTML file, includes configuration for Tailwind CSS and fonts
├── index.tsx         # The entry point of the React application
├── types.ts          # TypeScript type definitions for the project
└── documentation.md  # This file
└── instructions.md   # Detailed instructions for n8n integration
```

## 4. Customizing Your Website

Most of your website's content can be easily updated from a single file, making maintenance straightforward.

### Updating Text & Images

*   **For most pages (`HomePage`, `AboutPage`, etc.):** Open the relevant file in the `pages/` directory. The content is written directly in the JSX, making it easy to find and edit text or replace image URLs.
*   **For reusable content:** Check `constants.tsx`.

### Managing Navigation Links

To add, remove, or change the links in the Header and Footer, edit the `NAV_LINKS` array in `constants.tsx`.

```javascript
// in constants.tsx
export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  // ... add more links here
];
```

### Editing Services

Your list of services is managed in `constants.tsx`.
*   `SERVICES_OVERVIEW`: The first few services displayed on the Home page.
*   `ALL_SERVICES`: The complete list of services shown on the Services page.

To edit a service, simply modify the objects in these arrays.

```javascript
// in constants.tsx
export const ALL_SERVICES: Service[] = [
    {
      icon: <Zap size={32} className="text-brand-primary" />,
      title: 'Automation Setup', // Change title here
      description: 'Implement smart workflows...', // Change description here
    },
    // ...
];
```

### Changing Testimonials

Similar to services, the testimonials are stored in an array in `constants.tsx`. Edit the `TESTIMONIALS` array to update quotes, names, and images.

### Managing Blog Posts

The website includes a blog feature. All blog posts are managed from the `BLOG_POSTS` array in `constants.tsx`.

To add, edit, or remove a post, modify the objects in this array. Each post object has the following structure:

```javascript
// in constants.tsx
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'unique-post-identifier', // A URL-friendly string
    title: 'Your Blog Post Title',
    category: 'Productivity',
    image: 'https://image-url.com/your-image.jpeg',
    excerpt: 'A short, one-sentence summary for the blog listing page.',
    content: `The full content of your blog post. 
    
    You can create paragraphs by leaving a blank line between them.`
  },
  // ... more posts
];
```

### Customizing Theme & Colors

Your brand colors and fonts are configured directly within the `<script>` tag in `index.html`.

```html
<!-- in index.html -->
<script>
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          'brand-primary': '#C48A6D', // Change this value
          'brand-secondary': '#A9725A', // Change this value
          // ... more colors
        },
        fontFamily: {
          'heading': ['Poppins', 'sans-serif'], // Change heading font
          'body': ['Nunito', 'sans-serif'],    // Change body font
        },
      }
    }
  }
</script>
```

Remember to import any new Google Fonts if you change the `fontFamily`.

## 5. Connecting n8n Automations

This website is built to integrate with [n8n](https://n8n.io/) to handle form submissions and power the AI chatbot. This allows you to create powerful, custom automations without needing a traditional backend.

For a detailed, step-by-step guide on how to set up and connect your n8n workflows, please see the **`instructions.md`** file included in this project.