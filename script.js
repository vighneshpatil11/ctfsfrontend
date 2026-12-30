/**
 * Frontend Showcase - Main Logic
 * Optimized for Internal GitHub Pages Hosting
 */

import projects from './projects.js';

document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const projectsGrid = document.getElementById('projects-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const navbar = document.querySelector('.navbar');

    /**
     * Render Project Cards
     * @param {Array} filteredProjects 
     */
    const renderProjects = (filteredProjects) => {
        projectsGrid.innerHTML = '';

        if (filteredProjects.length === 0) {
            projectsGrid.innerHTML = `<div class="loader-container"><p>No projects found.</p></div>`;
            return;
        }

        filteredProjects.forEach(project => {
            // AUTOMATIC URL GENERATION
            // Points to the project folder inside the repository
            const projectUrl = `./projects/${project.folder}/index.html`;
            
            const card = document.createElement('div');
            card.className = 'project-card';
            
            card.innerHTML = `
                ${project.featured ? '<span class="featured-tag">Featured</span>' : ''}
                <div class="card-image">
                    <img src="${project.image}" alt="${project.title}" loading="lazy">
                    <div class="card-overlay">
                        <a href="${projectUrl}" class="btn btn-primary btn-icon">
                            <i data-lucide="play"></i>
                            Launch Project
                        </a>
                    </div>
                </div>
                <div class="card-body">
                    <span class="card-category">${project.category}</span>
                    <h3 class="card-title">${project.title}</h3>
                    <p class="card-description">${project.description}</p>
                    <div class="card-footer">
                        <div class="card-links">
                            <a href="${projectUrl}" class="launch-link">
                                <i data-lucide="external-link"></i>
                                View Live
                            </a>
                        </div>
                    </div>
                </div>
            `;
            
            projectsGrid.appendChild(card);
        });

        // Refresh icons
        if (window.lucide) window.lucide.createIcons();
    };

    /**
     * Filter Logic
     */
    const filterProjects = (filter) => {
        filterButtons.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-filter') === filter);
        });

        const filtered = filter === 'all' 
            ? projects 
            : projects.filter(p => p.category === filter);
        
        projectsGrid.style.opacity = '0';
        setTimeout(() => {
            renderProjects(filtered);
            projectsGrid.style.opacity = '1';
        }, 250);
    };

    // Listeners
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => filterProjects(btn.getAttribute('data-filter')));
    });

    // Scroll Effects
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Initial render
    renderProjects(projects);
});
