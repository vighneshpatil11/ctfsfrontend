/**
 * Frontend Showcase - Internal Project Registry
 * 
 * Manage your showcased projects here.
 * 
 * Project Schema:
 * - id: Unique number
 * - folder: The folder name inside /projects/ (REQUIRED)
 * - title: Project display name
 * - description: Summary of the project
 * - category: 'CTF & Cybersecurity', 'Websites', 'Dashboards', 'Portfolios', 'Experiments'
 * - image: URL or path to screenshot (e.g., 'projects/folder/screenshot.png')
 * - featured: Highlight on homepage
 * 
 * NOTE: URLs are generated automatically: ./projects/${folder}/index.html
 */

const projects = [
    {
        id: 1,
        folder: "lakshya-ctf",
        title: "Lakshya CTF Platform",
        description: "A comprehensive cybersecurity training arena featuring diverse challenges and real-time score tracking.",
        category: "CTF & Cybersecurity",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
        featured: true
    },
    {
        id: 2,
        folder: "dashboard-demo",
        title: "Analytics Core",
        description: "Modern administrative interface with integrated data visualizations and system monitoring tools.",
        category: "Dashboards",
        image: "https://images.unsplash.com/photo-1551288049-bbbda5366391?auto=format&fit=crop&q=80&w=800",
        featured: true
    },
    {
        id: 3,
        folder: "portfolio-sample",
        title: "Minimalist Folio",
        description: "A clean, high-performance portfolio design focused on typography and white space.",
        category: "Portfolios",
        image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=800",
        featured: false
    }
];

export default projects;
