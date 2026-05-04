const express = require('express');
const path = require('path');
const fs = require('fs');

// Portfolio Builder - Interactive Multi-Page Portfolio System
// Created by: Samri0821
// Features: Theme selection, templates, multi-page portfolios

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Routes

// 1. Home Route - GET /
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 2. Form Route - GET /form
app.get('/form', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'form.html'));
});

// 2.5. Templates Gallery Route - GET /templates
app.get('/templates', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'templates.html'));
});

// 3. Submit Route - POST /submit
app.post('/submit', (req, res) => {
    try {
        const { name, bio, skills, experience, projects, services, email, theme, template } = req.body;
        
        // Generate unique ID using timestamp
        const id = Date.now();
        
        // Create portfolio data object
        const portfolioData = {
            id,
            name,
            bio,
            skills,
            experience,
            projects,
            services,
            email,
            theme: theme || 'ocean',
            template: template || 'modern'
        };
        
        // Save data to JSON file
        const fileName = `${id}.json`;
        const filePath = path.join(__dirname, 'data', fileName);
        
        fs.writeFileSync(filePath, JSON.stringify(portfolioData, null, 2));
        
        // Generate portfolio link
        const portfolioLink = `http://localhost:3000/portfolio/${id}`;
        
        // Log to terminal
        console.log(`\n🎉 New Portfolio Created!`);
        console.log(`👤 Name: ${name}`);
        console.log(`📧 Email: ${email}`);
        console.log(`🔗 Link: ${portfolioLink}`);
        console.log(`📁 File: ${fileName}`);
        console.log(`⏰ Created: ${new Date().toLocaleString()}`);
        console.log('─'.repeat(50));
        
        // Send response with portfolio link
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Portfolio Created!</title>
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <div class="container">
                    <div class="card">
                        <h1>🎉 Portfolio Created Successfully!</h1>
                        <p>Your portfolio has been generated and is ready to view.</p>
                        <div class="success-link">
                            <strong>Your Portfolio Link:</strong><br>
                            <a href="${portfolioLink}" target="_blank">${portfolioLink}</a>
                        </div>
                        <div class="button-group">
                            <a href="${portfolioLink}" class="btn btn-primary">View Portfolio</a>
                            <a href="/form" class="btn btn-secondary">Create Another</a>
                        </div>
                    </div>
                </div>
            </body>
            </html>
        `);
        
    } catch (error) {
        console.error('Error saving portfolio:', error);
        res.status(500).send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Error</title>
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <div class="container">
                    <div class="card">
                        <h1>❌ Error</h1>
                        <p>There was an error creating your portfolio. Please try again.</p>
                        <a href="/form" class="btn btn-primary">Go Back</a>
                    </div>
                </div>
            </body>
            </html>
        `);
    }
});

// 4. Portfolio Routes - Multi-page portfolio system
app.get('/portfolio/:id', (req, res) => {
    generatePortfolioPage(req, res, 'home');
});

app.get('/portfolio/:id/home', (req, res) => {
    generatePortfolioPage(req, res, 'home');
});

app.get('/portfolio/:id/about', (req, res) => {
    generatePortfolioPage(req, res, 'about');
});

app.get('/portfolio/:id/skills', (req, res) => {
    generatePortfolioPage(req, res, 'skills');
});

app.get('/portfolio/:id/experience', (req, res) => {
    generatePortfolioPage(req, res, 'experience');
});

app.get('/portfolio/:id/contact', (req, res) => {
    generatePortfolioPage(req, res, 'contact');
});

app.get('/portfolio/:id/interactive', (req, res) => {
    generatePortfolioPage(req, res, 'interactive');
});

// Helper function to generate portfolio pages
function generatePortfolioPage(req, res, page) {
    try {
        const id = req.params.id;
        const filePath = path.join(__dirname, 'data', `${id}.json`);
        
        // Check if file exists
        if (!fs.existsSync(filePath)) {
            return res.status(404).send(`
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Portfolio Not Found</title>
                    <link rel="stylesheet" href="/style.css">
                </head>
                <body>
                    <div class="container">
                        <div class="card">
                            <h1>❌ Portfolio Not Found</h1>
                            <p>The portfolio you're looking for doesn't exist.</p>
                            <a href="/" class="btn btn-primary">Go Home</a>
                        </div>
                    </div>
                </body>
                </html>
            `);
        }
        
        // Read portfolio data
        const portfolioData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        
        // Get theme and template from data, with defaults
        const selectedTheme = portfolioData.theme || 'ocean';
        const selectedTemplate = portfolioData.template || 'modern';
        
        // Generate navigation
        const navigation = `
            <nav class="portfolio-nav">
                <ul>
                    <li><a href="/portfolio/${id}/home" class="${page === 'home' ? 'active' : ''}">🏠 Home</a></li>
                    <li><a href="/portfolio/${id}/about" class="${page === 'about' ? 'active' : ''}">👤 About</a></li>
                    <li><a href="/portfolio/${id}/skills" class="${page === 'skills' ? 'active' : ''}">💼 Skills</a></li>
                    <li><a href="/portfolio/${id}/experience" class="${page === 'experience' ? 'active' : ''}">🏢 Experience</a></li>
                    <li><a href="/portfolio/${id}/contact" class="${page === 'contact' ? 'active' : ''}">📧 Contact</a></li>
                    <li><a href="/portfolio/${id}/interactive" class="${page === 'interactive' ? 'active' : ''}">🎮 Interactive</a></li>
                </ul>
            </nav>
        `;
        
        let pageContent = '';
        
        // Generate page content based on requested page
        switch(page) {
            case 'home':
                pageContent = generateHomePage(portfolioData, id);
                break;
            case 'about':
                pageContent = generateAboutPage(portfolioData);
                break;
            case 'skills':
                pageContent = generateSkillsPage(portfolioData);
                break;
            case 'experience':
                pageContent = generateExperiencePage(portfolioData);
                break;
            case 'contact':
                pageContent = generateContactPage(portfolioData, id);
                break;
            case 'interactive':
                pageContent = generateInteractivePage(portfolioData);
                break;
            default:
                pageContent = generateHomePage(portfolioData);
        }
        
        // Generate complete HTML page
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>${portfolioData.name} - ${page.charAt(0).toUpperCase() + page.slice(1)}</title>
                <link rel="stylesheet" href="/style.css">
            </head>
            <body class="theme-${selectedTheme}">
                <div class="container template-${selectedTemplate}">
                    ${navigation}
                    ${pageContent}
                </div>
                <script>
                    // Add smooth scrolling and interactive features
                    document.addEventListener('DOMContentLoaded', function() {
                        // Hero background image carousel
                        const heroImages = document.querySelectorAll('.hero-image');
                        if (heroImages.length > 0) {
                            let currentIndex = 0;
                            
                            function showNextImage() {
                                heroImages[currentIndex].classList.remove('active');
                                currentIndex = (currentIndex + 1) % heroImages.length;
                                heroImages[currentIndex].classList.add('active');
                            }
                            
                            // Change background image every 4 seconds
                            setInterval(showNextImage, 4000);
                        }
                        
                        // Parallax scrolling effect
                        const parallaxBg = document.querySelector('.parallax-bg');
                        if (parallaxBg) {
                            window.addEventListener('scroll', () => {
                                const scrolled = window.pageYOffset;
                                const parallaxSpeed = 0.5;
                                parallaxBg.style.transform = \`translateY(\${scrolled * parallaxSpeed}px)\`;
                            });
                        }
                        
                        // Animate skill bars on skills page
                        const skillBars = document.querySelectorAll('.skill-progress');
                        if (skillBars.length > 0) {
                            setTimeout(() => {
                                skillBars.forEach(bar => {
                                    bar.style.width = bar.getAttribute('data-width') || '80%';
                                });
                            }, 500);
                        }
                        
                        // Animate stats counters
                        const statNumbers = document.querySelectorAll('.stat-number');
                        if (statNumbers.length > 0) {
                            const observerOptions = {
                                threshold: 0.5,
                                rootMargin: '0px'
                            };
                            
                            const observer = new IntersectionObserver((entries) => {
                                entries.forEach(entry => {
                                    if (entry.isIntersecting) {
                                        const stat = entry.target;
                                        const target = parseInt(stat.getAttribute('data-target') || '100');
                                        let current = 0;
                                        const increment = target / 50;
                                        
                                        const timer = setInterval(() => {
                                            current += increment;
                                            if (current >= target) {
                                                current = target;
                                                clearInterval(timer);
                                            }
                                            stat.textContent = Math.floor(current) + (stat.getAttribute('data-suffix') || '');
                                        }, 30);
                                        
                                        observer.unobserve(stat);
                                    }
                                });
                            }, observerOptions);
                            
                            statNumbers.forEach(stat => observer.observe(stat));
                        }
                        
                        // Testimonial carousel
                        const testimonials = document.querySelectorAll('.testimonial');
                        if (testimonials.length > 0) {
                            let currentIndex = 0;
                            function showTestimonial(index) {
                                testimonials.forEach(t => t.classList.remove('active'));
                                testimonials[index].classList.add('active');
                            }
                            showTestimonial(0);
                            setInterval(() => {
                                currentIndex = (currentIndex + 1) % testimonials.length;
                                showTestimonial(currentIndex);
                            }, 5000);
                        }
                        
                        // Smooth scroll for navigation links
                        const navLinks = document.querySelectorAll('.portfolio-nav a');
                        navLinks.forEach(link => {
                            link.addEventListener('click', (e) => {
                                e.preventDefault();
                                window.location.href = link.href;
                            });
                        });
                        
                        // Add hover effects to showcase cards
                        const showcaseCards = document.querySelectorAll('.showcase-card');
                        showcaseCards.forEach(card => {
                            card.addEventListener('mouseenter', () => {
                                card.style.transform = 'translateY(-15px) scale(1.02)';
                            });
                            
                            card.addEventListener('mouseleave', () => {
                                card.style.transform = 'translateY(0) scale(1)';
                            });
                        });
                    });
                </script>
            </body>
            </html>
        `);
        
    } catch (error) {
        console.error('Error loading portfolio:', error);
        res.status(500).send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Error</title>
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <div class="container">
                    <div class="card">
                        <h1>❌ Error</h1>
                        <p>There was an error loading this portfolio.</p>
                        <a href="/" class="btn btn-primary">Go Home</a>
                    </div>
                </div>
            </body>
            </html>
        `);
    }
}

// Page generation functions
function generateHomePage(data, id) {
    return `
        <div class="interactive-hero">
            <div class="hero-background">
                <div class="hero-image-carousel">
                    <div class="hero-image active"></div>
                    <div class="hero-image"></div>
                    <div class="hero-image"></div>
                    <div class="hero-image"></div>
                </div>
            </div>
            
            <div class="floating-elements">
                <div class="floating-element"></div>
                <div class="floating-element"></div>
                <div class="floating-element"></div>
                <div class="floating-element"></div>
            </div>
            
            <div class="hero-content">
                <h1 class="hero-title">${data.name}</h1>
                <p class="hero-subtitle">${data.bio}</p>
                <p class="hero-description">Welcome to my interactive portfolio showcase. Explore my work, skills, and professional journey through an immersive experience.</p>
                <div class="hero-buttons">
                    <a href="/portfolio/${id}/about" class="hero-btn hero-btn-primary">Explore My Work</a>
                    <a href="/portfolio/${id}/contact" class="hero-btn hero-btn-secondary">Get In Touch</a>
                </div>
            </div>
        </div>
        
        <div class="portfolio-showcase">
            <div class="container">
                <div class="page-header">
                    <h1>Portfolio Showcase</h1>
                    <p>Explore different portfolio styles and CV collections</p>
                </div>
                
                <div class="showcase-grid">
                    <div class="showcase-card">
                        <div class="showcase-image"></div>
                        <div class="showcase-content">
                            <h3 class="showcase-title">Professional Portfolio</h3>
                            <p class="showcase-description">Modern, clean design perfect for corporate professionals and freelancers.</p>
                            <div class="showcase-features">
                                <span class="feature-tag">Responsive</span>
                                <span class="feature-tag">Professional</span>
                                <span class="feature-tag">Modern</span>
                            </div>
                            <a href="/portfolio/${id}/skills" class="showcase-btn">View Skills</a>
                        </div>
                    </div>
                    
                    <div class="showcase-card">
                        <div class="showcase-image"></div>
                        <div class="showcase-content">
                            <h3 class="showcase-title">Creative CV</h3>
                            <p class="showcase-description">Artistic and unique design for creative professionals and designers.</p>
                            <div class="showcase-features">
                                <span class="feature-tag">Creative</span>
                                <span class="feature-tag">Unique</span>
                                <span class="feature-tag">Artistic</span>
                            </div>
                            <a href="/portfolio/${id}/interactive" class="showcase-btn">Interactive View</a>
                        </div>
                    </div>
                    
                    <div class="showcase-card">
                        <div class="showcase-image"></div>
                        <div class="showcase-content">
                            <h3 class="showcase-title">Technical Portfolio</h3>
                            <p class="showcase-description">Developer-focused portfolio with project highlights and technical skills.</p>
                            <div class="showcase-features">
                                <span class="feature-tag">Technical</span>
                                <span class="feature-tag">Developer</span>
                                <span class="feature-tag">Code-focused</span>
                            </div>
                            <a href="/portfolio/${id}/experience" class="showcase-btn">View Experience</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="interactive-stats">
            <div class="parallax-bg"></div>
            <div class="container stats-container">
                <div class="page-header">
                    <h1>Achievements & Stats</h1>
                    <p>Numbers that represent my journey and expertise</p>
                </div>
                
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-number" data-target="25" data-suffix="+">0</div>
                        <div class="stat-label">Projects Completed</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number" data-target="5" data-suffix="+">0</div>
                        <div class="stat-label">Years Experience</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number" data-target="50" data-suffix="+">0</div>
                        <div class="stat-label">Happy Clients</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number" data-target="15" data-suffix="+">0</div>
                        <div class="stat-label">Skills Mastered</div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="page-content">
            <div class="section">
                <h2>🚀 Featured Projects</h2>
                <p>${data.projects}</p>
            </div>
            
            <div class="section">
                <h2>🛠️ Services Offered</h2>
                <p>${data.services}</p>
            </div>
        </div>
    `;
}

function generateAboutPage(data) {
    return `
        <div class="page-content">
            <div class="page-header">
                <h1>About Me</h1>
                <p>Get to know me better</p>
            </div>
            
            <div class="section">
                <h2>👤 My Story</h2>
                <p>${data.bio}</p>
            </div>
            
            <div class="section">
                <h2>🎯 My Mission</h2>
                <p>I'm passionate about creating innovative solutions that make a difference. With expertise in various technologies and a commitment to excellence, I strive to deliver outstanding results for every project.</p>
            </div>
            
            <div class="section">
                <h2>💡 Why Choose Me</h2>
                <ul>
                    <li>Professional approach to every project</li>
                    <li>Strong problem-solving skills</li>
                    <li>Excellent communication and collaboration</li>
                    <li>Commitment to continuous learning</li>
                    <li>Attention to detail and quality</li>
                </ul>
            </div>
        </div>
    `;
}

function generateSkillsPage(data) {
    const skills = data.skills.split(',').map(skill => skill.trim());
    const skillIcons = ['💻', '🎨', '📱', '🔧', '🌐', '🗄️', '⚡', '🔒'];
    
    return `
        <div class="page-content">
            <div class="page-header">
                <h1>My Skills</h1>
                <p>Technologies and expertise I bring to your projects</p>
            </div>
            
            <div class="skills-grid">
                ${skills.map((skill, index) => `
                    <div class="skill-card">
                        <div class="skill-icon">${skillIcons[index % skillIcons.length]}</div>
                        <div class="skill-name">${skill}</div>
                        <div class="skill-level">
                            <div class="skill-progress" data-width="${Math.floor(Math.random() * 30) + 70}%"></div>
                        </div>
                        <small>Proficiency: ${Math.floor(Math.random() * 30) + 70}%</small>
                    </div>
                `).join('')}
            </div>
            
            <div class="section">
                <h2>📚 Continuous Learning</h2>
                <p>I'm always expanding my skillset and staying up-to-date with the latest technologies and best practices in the industry.</p>
            </div>
        </div>
    `;
}

function generateExperiencePage(data) {
    return `
        <div class="page-content">
            <div class="page-header">
                <h1>My Experience</h1>
                <p>Professional journey and achievements</p>
            </div>
            
            <div class="timeline">
                <div class="timeline-item">
                    <div class="timeline-content">
                        <h3>Senior Developer</h3>
                        <p>Leading development teams and architecting scalable solutions</p>
                        <small>2022 - Present</small>
                    </div>
                    <div class="timeline-dot"></div>
                    <div class="timeline-date">2022</div>
                </div>
                
                <div class="timeline-item">
                    <div class="timeline-content">
                        <h3>Full Stack Developer</h3>
                        <p>Developed and maintained web applications using modern technologies</p>
                        <small>2020 - 2022</small>
                    </div>
                    <div class="timeline-dot"></div>
                    <div class="timeline-date">2020</div>
                </div>
                
                <div class="timeline-item">
                    <div class="timeline-content">
                        <h3>Junior Developer</h3>
                        <p>Started my professional journey, learning and growing rapidly</p>
                        <small>2018 - 2020</small>
                    </div>
                    <div class="timeline-dot"></div>
                    <div class="timeline-date">2018</div>
                </div>
            </div>
            
            <div class="section">
                <h2>📝 Additional Experience</h2>
                <p>${data.experience}</p>
            </div>
        </div>
    `;
}

function generateContactPage(data, id) {
    return `
        <div class="page-content">
            <div class="page-header">
                <h1>Get In Touch</h1>
                <p>I'd love to hear from you!</p>
            </div>
            
            <div class="contact-form">
                <form onsubmit="handleSubmit(event)">
                    <div class="form-group">
                        <label for="name">Your Name *</label>
                        <input type="text" id="name" name="name" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="email">Your Email *</label>
                        <input type="email" id="email" name="email" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="subject">Subject *</label>
                        <input type="text" id="subject" name="subject" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="message">Message *</label>
                        <textarea id="message" name="message" required></textarea>
                    </div>
                    
                    <button type="submit" class="contact-btn">Send Message</button>
                </form>
            </div>
            
            <div class="section">
                <h2>📧 Contact Information</h2>
                <p><strong>Email:</strong> ${data.email}</p>
                <p><strong>Location:</strong> Available for remote work worldwide</p>
                <p><strong>Response Time:</strong> Usually within 24 hours</p>
            </div>
        </div>
        
        <script>
            function handleSubmit(event) {
                event.preventDefault();
                alert('Thank you for your message! I will get back to you soon.');
                event.target.reset();
            }
        </script>
    `;
}

function generateInteractivePage(data) {
    return `
        <div class="page-content">
            <div class="page-header">
                <h1>Interactive Showcase</h1>
                <p>Explore my work in an interactive way</p>
            </div>
            
            <div class="interactive-section">
                <div class="interactive-widget">
                    <h3 class="widget-title">🚀 Project Gallery</h3>
                    <div class="project-gallery">
                        <div class="project-card">
                            <div class="project-image">🌟</div>
                            <div class="project-info">
                                <h4 class="project-title">Featured Project</h4>
                                <p class="project-description">${data.projects}</p>
                                <div class="project-tech">
                                    <span class="tech-tag">JavaScript</span>
                                    <span class="tech-tag">React</span>
                                    <span class="tech-tag">Node.js</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="project-card">
                            <div class="project-image">💡</div>
                            <div class="project-info">
                                <h4 class="project-title">Innovation Project</h4>
                                <p class="project-description">Cutting-edge solution with modern technologies</p>
                                <div class="project-tech">
                                    <span class="tech-tag">Python</span>
                                    <span class="tech-tag">AI/ML</span>
                                    <span class="tech-tag">Cloud</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="project-card">
                            <div class="project-image">🎨</div>
                            <div class="project-info">
                                <h4 class="project-title">Creative Work</h4>
                                <p class="project-description">Beautiful design with exceptional user experience</p>
                                <div class="project-tech">
                                    <span class="tech-tag">UI/UX</span>
                                    <span class="tech-tag">CSS</span>
                                    <span class="tech-tag">Animation</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="interactive-widget">
                    <h3 class="widget-title">💬 Client Testimonials</h3>
                    <div class="testimonial-carousel">
                        <div class="testimonial active">
                            <p class="testimonial-text">"Exceptional work! Delivered beyond expectations and on time."</p>
                            <div class="testimonial-author">Sarah Johnson</div>
                            <div class="testimonial-role">CEO, Tech Company</div>
                        </div>
                        
                        <div class="testimonial">
                            <p class="testimonial-text">"Highly professional and skilled. Would definitely work again."</p>
                            <div class="testimonial-author">Mike Chen</div>
                            <div class="testimonial-role">Product Manager</div>
                        </div>
                        
                        <div class="testimonial">
                            <p class="testimonial-text">"Creative solutions and excellent communication throughout the project."</p>
                            <div class="testimonial-author">Emily Davis</div>
                            <div class="testimonial-role">Marketing Director</div>
                        </div>
                    </div>
                </div>
                
                <div class="interactive-widget">
                    <h3 class="widget-title">🎯 Skills Assessment</h3>
                    <p>Hover over the skills below to see proficiency levels:</p>
                    <div class="skills-grid">
                        ${data.skills.split(',').slice(0, 6).map((skill, index) => `
                            <div class="skill-card">
                                <div class="skill-icon">📊</div>
                                <div class="skill-name">${skill.trim()}</div>
                                <div class="skill-level">
                                    <div class="skill-progress" data-width="${Math.floor(Math.random() * 30) + 70}%"></div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
}

// 5. List All Portfolios Route - GET /portfolios
app.get('/portfolios', (req, res) => {
    try {
        const dataDir = path.join(__dirname, 'data');
        const files = fs.readdirSync(dataDir).filter(file => file.endsWith('.json'));
        
        if (files.length === 0) {
            return res.send(`
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>All Portfolios</title>
                    <link rel="stylesheet" href="/style.css">
                </head>
                <body>
                    <div class="container">
                        <div class="card">
                            <h1>📂 No Portfolios Found</h1>
                            <p>No portfolios have been created yet.</p>
                            <a href="/form" class="btn btn-primary">Create First Portfolio</a>
                        </div>
                    </div>
                </body>
                </html>
            `);
        }
        
        let portfolioList = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>All Portfolios</title><link rel="stylesheet" href="/style.css"></head><body><div class="container"><div class="card"><h1>📂 All Portfolios</h1><div class="portfolio-list">';
        
        files.forEach(file => {
            const id = file.replace('.json', '');
            const filePath = path.join(dataDir, file);
            const portfolioData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            
            portfolioList += `
                <div class="portfolio-item">
                    <h3>${portfolioData.name}</h3>
                    <p>${portfolioData.bio}</p>
                    <div class="portfolio-links">
                        <a href="/portfolio/${id}" class="btn btn-primary" target="_blank">View Portfolio</a>
                        <a href="http://localhost:3000/portfolio/${id}" class="btn btn-secondary">Copy Link</a>
                    </div>
                </div>
            `;
        });
        
        portfolioList += '</div><a href="/" class="btn btn-secondary">Back to Home</a></div></body></html>';
        res.send(portfolioList);
        
    } catch (error) {
        console.error('Error listing portfolios:', error);
        res.status(500).send('Error loading portfolios');
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Portfolio Builder server running on http://localhost:${PORT}`);
    console.log(`📁 Data directory: ${path.join(__dirname, 'data')}`);
    console.log(`📁 Public directory: ${path.join(__dirname, 'public')}`);
    console.log('\n📋 Available Routes:');
    console.log(`   Home:           http://localhost:${PORT}/`);
    console.log(`   Form:           http://localhost:${PORT}/form`);
    console.log(`   Templates:      http://localhost:${PORT}/templates`);
    console.log(`   All Portfolios: http://localhost:${PORT}/portfolios`);
    console.log('\n💡 Terminal Commands:');
    console.log(`   List portfolios:   ls "${path.join(__dirname, 'data')}"`);
    console.log(`   View portfolio:    cat "${path.join(__dirname, 'data')}/<id>.json"`);
    console.log(`   Stop server:       Ctrl + C`);
    console.log('\n🎯 To get portfolio links:');
    console.log('   1. Create a portfolio via the form');
    console.log('   2. Links will appear in this terminal');
    console.log('   3. Visit /portfolios to see all existing portfolios');
    console.log('─'.repeat(60));
});
