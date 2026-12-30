/**
 * Frontend Showcase - Project Configuration
 * 
 * Add, edit, or remove project objects in the projects array below.
 * 
 * Project Schema:
 * - id: Unique number
 * - title: Project name
 * - description: Short summary (1-2 sentences)
 * - category: One of: 'CTF & Cybersecurity', 'Websites', 'Dashboards', 'Portfolios', 'Experiments'
 * - image: URL to project thumbnail (local path or remote URL)
 * - liveUrl: Link to the hosted project
 * - githubUrl: Link to the source code (optional)
 * - featured: Boolean to highlight project (optional)
 */

const projects = [
    {
        id: 1,
        title: "Cyber Guardian CTF",
        description: "An interactive Capture The Flag platform designed for cybersecurity training with real-world scenarios.",
        category: "CTF & Cybersecurity",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
        liveUrl: "https://example.com/ctf",
        githubUrl: "https://github.com",
        featured: true
    },
    {
        id: 2,
        title: "Nexus Dashboard",
        description: "A high-performance SaaS dashboard featuring real-time data visualization and custom analytics widgets.",
        category: "Dashboards",
        image: "https://images.unsplash.com/photo-1551288049-bbbda5366391?auto=format&fit=crop&q=80&w=800",
        liveUrl: "https://example.com/dashboard",
        githubUrl: "https://github.com",
        featured: true
    },
    {
        id: 3,
        title: "Ethereal Portfolio",
        description: "A minimalist, typography-focused portfolio design for creative professionals.",
        category: "Portfolios",
        image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=800",
        liveUrl: "https://example.com/portfolio",
        githubUrl: "https://github.com",
        featured: false
    },
    {
        id: 4,
        title: "Flux UI Components",
        description: "An experimental library of physics-based UI components built with vanilla JavaScript.",
        category: "Experiments",
        image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800",
        liveUrl: "https://example.com/experiments",
        githubUrl: "https://github.com",
        featured: false
    },
    {
        id: 5,
        title: "Aura Creative Agency",
        description: "A visually stunning website for a digital agency with smooth scroll animations and immersive layouts.",
        category: "Websites",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
        liveUrl: "https://example.com/agency",
        featured: true
    },
    {
        id: 6,
        title: "Data Core Viz",
        description: "Advanced data visualization tool for monitoring network security events in real-time.",
        category: "CTF & Cybersecurity",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&q=80&w=800",
        liveUrl: "https://example.com/viz",
        githubUrl: "https://github.com",
        featured: false
    }
];

export default projects;
