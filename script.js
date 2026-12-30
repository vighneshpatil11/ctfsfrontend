/**
 * Frontend Showcase - Main Logic
 */

import projects from './projects.js';

document.addEventListener('DOMContentLoaded', () => {
    // State
    let currentFilter = 'all';

    // Elements
    const projectsGrid = document.getElementById('projects-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const navbar = document.querySelector('.navbar');

    /**
     * Render Project Cards
     * @param {Array} filteredProjects 
     */
    const renderProjects = (filteredProjects) => {
        // Clear grid
        projectsGrid.innerHTML = '';

        if (filteredProjects.length === 0) {
            projectsGrid.innerHTML = `
                <div class="loader-container">
                    <p class="section-desc">No projects found in this category.</p>
                </div>
            `;
            return;
        }

        filteredProjects.forEach(project => {
            const card = document.createElement('div');
            card.className = 'project-card animate-in';
            
            // Generate Project Card HTML
            card.innerHTML = `
                ${project.featured ? '<span class="featured-tag">Featured</span>' : ''}
                <div class="card-image">
                    <img src="${project.image}" alt="${project.title}" loading="lazy">
                    <div class="card-overlay">
                        <a href="${project.liveUrl}" target="_blank" class="btn btn-primary btn-icon">
                            <i data-lucide="external-link"></i>
                            Live Preview
                        </a>
                    </div>
                </div>
                <div class="card-body">
                    <span class="card-category">${project.category}</span>
                    <h3 class="card-title">${project.title}</h3>
                    <p class="card-description">${project.description}</p>
                    <div class="card-footer">
                        <div class="card-links">
                            <a href="${project.liveUrl}" target="_blank">
                                <i data-lucide="eye"></i>
                                View
                            </a>
                            ${project.githubUrl ? `
                                <a href="${project.githubUrl}" target="_blank">
                                    <i data-lucide="github"></i>
                                    Code
                                </a>
                            ` : ''}
                        </div>
                    </div>
                </div>
            `;
            
            projectsGrid.appendChild(card);
        });

        // Re-initialize Lucide icons for dynamic content
        if (window.lucide) {
            window.lucide.createIcons();
        }
    };

    /**
     * Filter Projects
     * @param {string} filter 
     */
    const filterProjects = (filter) => {
        currentFilter = filter;
        
        // Update button active state
        filterButtons.forEach(btn => {
            if (btn.getAttribute('data-filter') === filter) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Apply filtering logic
        const filtered = filter === 'all' 
            ? projects 
            : projects.filter(p => p.category === filter);
        
        // Render with slight delay for animation feel
        projectsGrid.style.opacity = '0';
        setTimeout(() => {
            renderProjects(filtered);
            projectsGrid.style.opacity = '1';
        }, 200);
    };

    // Event Listeners for Filters
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterProjects(btn.getAttribute('data-filter'));
        });
    });

    // Sticky Navbar with Scroll Blur
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 12, 0.9)';
            navbar.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'rgba(10, 10, 12, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Smooth scroll for nav links (handled by CSS, but good for custom logic)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = navbar.offsetHeight;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mobile Menu Toggle Logic (Simple version)
    const mobileMenuBtn = document.querySelector('.mobile-menu-toggle');
    mobileMenuBtn.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        
        if (navLinks.style.display === 'flex') {
            navLinks.style.position = 'absolute';
            navLinks.style.top = 'var(--nav-height)';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.flexDirection = 'column';
            navLinks.style.background = 'var(--bg-dark)';
            navLinks.style.padding = '2rem';
            navLinks.style.borderBottom = '1px solid var(--border)';
        }
    });

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial Render
    renderProjects(projects);
});
