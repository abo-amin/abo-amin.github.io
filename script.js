// Modern Portfolio Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS animation library
    AOS.init({
        duration: 800,
        easing: 'ease',
        once: true
    });

    // Load and populate data from data.js
    loadData();
    
    // Initialize mobile navigation
    initMobileNav();
    
    // Initialize typing effect
    initTypingEffect();
    
    // Initialize certificate modal
    initCertificateModal();
    
    // Initialize contact form
    initContactForm();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Create particle effect in the background
    createParticles();
});

// Load data from the data.js file
function loadData() {
    // Check if portfolioData exists
    if (typeof portfolioData === 'undefined') {
        console.error('Portfolio data not found!');
        return;
    }
    
    // Set profile image
    document.getElementById('profile-img').src = portfolioData.profileImage;
    
    // Set social media links
    document.getElementById('linkedin-link').href = portfolioData.contact.linkedin;
    document.getElementById('github-link').href = portfolioData.contact.github;
    document.getElementById('email-link').href = `mailto:${portfolioData.contact.email}`;
    
    // Set bio text
    document.getElementById('bio-text').textContent = portfolioData.bio;
    
    // Load skills
    loadSkills();
    
    // Load projects
    loadProjects();
    
    // Load experience
    loadExperience();
    
    // Load education
    loadEducation();
    
    // Load certificates
    loadCertificates();
    
    // Set contact information
    document.getElementById('contact-email').textContent = portfolioData.contact.email;
    document.getElementById('contact-linkedin').href = portfolioData.contact.linkedin;
    document.getElementById('contact-github').href = portfolioData.contact.github;
    
    // Set footer links
    document.getElementById('footer-linkedin').href = portfolioData.contact.linkedin;
    document.getElementById('footer-github').href = portfolioData.contact.github;
    document.getElementById('footer-email').href = `mailto:${portfolioData.contact.email}`;
}

// Load skills section
function loadSkills() {
    const technicalSkillsGrid = document.getElementById('technical-skills-grid');
    const additionalSkillsBadges = document.getElementById('additional-skills-badges');
    
    // Load technical skills
    portfolioData.skills.forEach(skill => {
        const skillCard = document.createElement('div');
        skillCard.className = 'skill-card';
        skillCard.innerHTML = `
            <div class="skill-icon">
                <i class="${skill.icon}"></i>
            </div>
            <div class="skill-name">${skill.name}</div>
            <div class="skill-level">
                <div class="skill-level-fill" data-level="${skill.level}"></div>
            </div>
        `;
        technicalSkillsGrid.appendChild(skillCard);
    });
    
    // Load additional skills
    portfolioData.additionalSkills.forEach(skill => {
        const skillBadge = document.createElement('div');
        skillBadge.className = 'skill-badge';
        skillBadge.textContent = skill;
        additionalSkillsBadges.appendChild(skillBadge);
    });
    
    // Animate skill bars on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillLevelElements = entry.target.querySelectorAll('.skill-level-fill');
                skillLevelElements.forEach(element => {
                    const level = element.getAttribute('data-level');
                    element.style.width = `${level}%`;
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(document.getElementById('skills'));
}

// Load projects section
function loadProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    
    portfolioData.projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.setAttribute('data-aos', 'fade-up');
        
        // Create technologies HTML
        const techHTML = project.technologies.map(tech => `<span>${tech}</span>`).join('');
        
        projectCard.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.name}">
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.name}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">${techHTML}</div>
                <a href="${project.sourceUrl}" target="_blank" class="project-link">View Source</a>
            </div>
        `;
        
        projectsGrid.appendChild(projectCard);
    });
}

// Load experience section
function loadExperience() {
    const experienceTimeline = document.getElementById('experience-timeline');
    
    portfolioData.experience.forEach((exp, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.setAttribute('data-aos', 'fade-up');
        
        timelineItem.innerHTML = `
            <div class="timeline-content">
                <p class="timeline-date">${exp.period}</p>
                <h3 class="timeline-title">${exp.position}</h3>
                <p class="timeline-company">${exp.company}</p>
                <p class="timeline-description">${exp.description}</p>
            </div>
        `;
        
        experienceTimeline.appendChild(timelineItem);
    });
}

// Load education section
function loadEducation() {
    const educationInfo = document.getElementById('education-info');
    const education = portfolioData.education[0]; // Assuming one education entry
    
    educationInfo.innerHTML = `
        <h3 class="education-degree">${education.degree}</h3>
        <p class="education-institution">${education.institution}</p>
        <p class="education-period">${education.period}</p>
        <p class="education-gpa">GPA: ${education.gpa}</p>
    `;
}

// Load certificates section
function loadCertificates() {
    const certificatesGrid = document.getElementById('certificates-grid');
    
    portfolioData.certificates.forEach(certificate => {
        const certificateCard = document.createElement('div');
        certificateCard.className = 'certificate-card';
        certificateCard.setAttribute('data-aos', 'fade-up');
        certificateCard.setAttribute('data-image', certificate.image);
        certificateCard.setAttribute('data-link', certificate.link);
        
        certificateCard.innerHTML = `
            <div class="certificate-image">
                <img src="${certificate.image}" alt="${certificate.name}">
            </div>
            <div class="certificate-content">
                <h3 class="certificate-title">${certificate.name}</h3>
                <p class="certificate-date">${certificate.date}</p>
                <a href="${certificate.link}" target="_blank" class="certificate-link">View Certificate</a>
            </div>
        `;
        
        certificateCard.addEventListener('click', function() {
            openCertificateModal(this);
        });
        
        certificatesGrid.appendChild(certificateCard);
    });
}

// Initialize mobile navigation
function initMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    navToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        
        // Change icon based on state
        const icon = this.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // Close menu when clicking on links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
    
    // Sticky navbar
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 100) {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.padding = '15px 0';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
}

// Initialize typing effect
function initTypingEffect() {
    const text = portfolioData.title;
    const typingElement = document.getElementById('typing-text');
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            typingElement.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    
    typeWriter();
}

// Initialize certificate modal
function initCertificateModal() {
    const modal = document.getElementById('certificate-modal');
    const closeBtn = document.querySelector('.close-modal');
    
    closeBtn.addEventListener('click', function() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    });
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.style.display = 'none';
            }, 300);
        }
    });
}

// Open certificate modal
function openCertificateModal(element) {
    const modal = document.getElementById('certificate-modal');
    const modalImage = document.getElementById('modal-image');
    const externalLink = document.getElementById('certificate-external-link');
    
    modalImage.src = element.getAttribute('data-image');
    externalLink.href = element.getAttribute('data-link');
    
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
}

// Initialize contact form
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Simple form validation
        if (name && email && message) {
            // In a real application, you would send this data to a server
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        } else {
            alert('Please fill in all fields');
        }
    });
}

// Initialize scroll animations
function initScrollAnimations() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70, // Adjust for navbar height
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Highlight active nav link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section, header');
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Create particle effect in the background
function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    const numParticles = 50;
    
    for (let i = 0; i < numParticles; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random position, size, and animation delay
        const size = Math.random() * 5 + 2;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background-color: rgba(99, 102, 241, ${Math.random() * 0.5 + 0.1});
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            border-radius: 50%;
            animation: float ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: -${Math.random() * 10}s;
        `;
        
        particlesContainer.appendChild(particle);
    }
}

// Add keyframe animation for particles
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px) rotate(360deg);
            opacity: 0;
        }
    }
    
    .particle {
        pointer-events: none;
    }
`;
document.head.appendChild(style);
