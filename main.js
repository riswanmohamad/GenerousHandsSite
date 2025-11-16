// Generous Hands - Main JavaScript
// Handles dynamic content loading and interactivity

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeHeroContent();
    initializeCarousel();
    initializeAboutSection();
    initializeCurrentProjects();
    initializePastProjects();
    initializeContactSection();
    initializeViewAllToggle();
    initializeContactForm();
    initializeHamburgerMenu();
    setCurrentYear();
});

// ===================================
// Hero Section
// ===================================
function initializeHeroContent() {
    const heroTitle = document.getElementById('heroTitle');
    const heroTagline = document.getElementById('heroTagline');
    
    if (heroTitle) heroTitle.textContent = siteData.siteName;
    if (heroTagline) heroTagline.textContent = siteData.tagline;
}

// ===================================
// Carousel Functionality
// ===================================
let currentSlide = 0;
let carouselInterval;

function initializeCarousel() {
    const carouselInner = document.getElementById('carouselInner');
    const indicatorsContainer = document.getElementById('carouselIndicators');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (!carouselInner || !siteData.heroImages) return;
    
    // Create carousel slides
    siteData.heroImages.forEach((image, index) => {
        const slide = document.createElement('div');
        slide.className = `carousel-slide ${index === 0 ? 'active' : ''}`;
        slide.innerHTML = `
            <img src="${image.url}" alt="${image.alt}">
        `;
        carouselInner.appendChild(slide);
        
        // Create indicator
        const indicator = document.createElement('div');
        indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
        indicator.addEventListener('click', () => goToSlide(index));
        indicatorsContainer.appendChild(indicator);
    });
    
    // Navigation buttons
    if (prevBtn) prevBtn.addEventListener('click', () => changeSlide(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => changeSlide(1));
    
    // Auto-advance every 5 seconds
    startCarouselAutoplay();
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return;
    
    // Remove active class from current slide
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    // Calculate new slide index
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    
    // Add active class to new slide
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    // Reset autoplay timer
    resetCarouselAutoplay();
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return;
    
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    resetCarouselAutoplay();
}

function startCarouselAutoplay() {
    carouselInterval = setInterval(() => {
        changeSlide(1);
    }, 5000); // 5 seconds
}

function resetCarouselAutoplay() {
    clearInterval(carouselInterval);
    startCarouselAutoplay();
}

// ===================================
// About Section
// ===================================
function initializeAboutSection() {
    const aboutDescription = document.getElementById('aboutDescription');
    const missionList = document.getElementById('missionList');
    
    if (aboutDescription) {
        aboutDescription.textContent = siteData.about.description;
    }
    
    if (missionList && siteData.about.mission) {
        siteData.about.mission.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            missionList.appendChild(li);
        });
    }
}

// ===================================
// Current Projects Section
// ===================================
function initializeCurrentProjects() {
    const currentProjectsGrid = document.getElementById('currentProjectsGrid');
    
    if (!currentProjectsGrid || !siteData.currentProjects) return;
    
    siteData.currentProjects.forEach(project => {
        const projectCard = createCurrentProjectCard(project);
        currentProjectsGrid.appendChild(projectCard);
    });
}

function createCurrentProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'current-project-card';
    
    const startDate = new Date(project.startDate);
    const formattedDate = startDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
    
    card.innerHTML = `
        <img src="${project.imageUrl}" alt="${project.title}">
        <div class="current-project-content">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <span class="project-status">Ongoing since ${formattedDate}</span>
        </div>
    `;
    
    return card;
}

// ===================================
// Past Projects Section
// ===================================
function initializePastProjects() {
    const pastProjectsGrid = document.getElementById('pastProjectsGrid');
    
    if (!pastProjectsGrid || !siteData.pastProjects) return;
    
    // Show only first 6 projects initially
    const firstSixProjects = siteData.pastProjects.slice(0, 6);
    
    firstSixProjects.forEach(project => {
        const projectCard = createProjectCard(project);
        pastProjectsGrid.appendChild(projectCard);
    });
}

function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    
    const projectDate = new Date(project.date);
    const formattedDate = projectDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
    
    card.innerHTML = `
        <img src="${project.imageUrl}" alt="${project.title}">
        <div class="project-card-content">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-meta">
                <span class="project-date">${formattedDate}</span>
                <span class="project-category">${project.category}</span>
            </div>
        </div>
    `;
    
    return card;
}

// ===================================
// View All Projects Toggle
// ===================================
function initializeViewAllToggle() {
    const viewAllBtn = document.getElementById('viewAllBtn');
    const allProjectsGrid = document.getElementById('allProjectsGrid');
    
    if (!viewAllBtn || !allProjectsGrid) return;
    
    viewAllBtn.addEventListener('click', function() {
        const isHidden = allProjectsGrid.classList.contains('hidden');
        
        if (isHidden) {
            // Load remaining projects (from index 6 onwards)
            const remainingProjects = siteData.pastProjects.slice(6);
            
            allProjectsGrid.innerHTML = ''; // Clear any existing content
            
            remainingProjects.forEach(project => {
                const projectCard = createProjectCard(project);
                allProjectsGrid.appendChild(projectCard);
            });
            
            allProjectsGrid.classList.remove('hidden');
            viewAllBtn.textContent = 'Show Less';
            
            // Smooth scroll to the expanded section
            setTimeout(() => {
                allProjectsGrid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        } else {
            // Hide the additional projects
            allProjectsGrid.classList.add('hidden');
            viewAllBtn.textContent = 'View All Projects';
            
            // Scroll back to the button
            viewAllBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });
}

// ===================================
// Contact Section
// ===================================
function initializeContactSection() {
    const contactEmail = document.getElementById('contactEmail');
    const contactPhone = document.getElementById('contactPhone');
    
    if (contactEmail) {
        contactEmail.textContent = siteData.contact.email;
        contactEmail.href = `mailto:${siteData.contact.email}`;
    }
    
    if (contactPhone) {
        contactPhone.textContent = siteData.contact.phone;
    }
}

// ===================================
// Contact Form Submission (Mock)
// ===================================
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value,
            timestamp: new Date().toISOString()
        };
        
        // Mock submission - log to console
        console.log('=== Contact Form Submission (Mock) ===');
        console.log('Form Data:', formData);
        console.log('This is a mock submission. Implement backend integration later.');
        console.log('======================================');
        
        // Show success message
        if (formMessage) {
            formMessage.textContent = 'Thank you for your message! We will get back to you soon.';
            formMessage.className = 'form-message success';
            formMessage.classList.remove('hidden');
            
            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.classList.add('hidden');
            }, 5000);
        }
        
        // Reset form
        contactForm.reset();
    });
}

// ===================================
// Utility Functions
// ===================================
function setCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ===================================
// Hamburger Menu Toggle
// ===================================
function initializeHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!hamburger || !navMenu) return;
    
    // Toggle menu on hamburger click
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    
    // Close menu when a nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Smooth scrolling for navigation links (if needed)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
