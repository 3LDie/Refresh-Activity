// ==================== Dark Mode Toggle ====================
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

// Check for saved dark mode preference
const isDarkMode = localStorage.getItem('darkMode') === 'true';
if (isDarkMode) {
    body.classList.add('dark-mode');
}

// Toggle dark mode
darkModeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    
    // Add animation effect
    darkModeToggle.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        darkModeToggle.style.transform = 'rotate(0deg)';
    }, 300);
});

// ==================== Mobile Navigation ====================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ==================== Dynamic Timeline Content ====================
const timelineData = [
    {
        date: '2024 - Present',
        title: 'Senior Full Stack Developer',
        company: 'Tech Innovations Inc.',
        description: 'Leading development of scalable web applications using React, Node.js, and cloud technologies. Mentoring junior developers and implementing best practices.'
    },
    {
        date: '2022 - 2024',
        title: 'Full Stack Developer',
        company: 'Digital Solutions Co.',
        description: 'Developed and maintained multiple client projects, focusing on responsive design and optimal user experience. Improved application performance by 40%.'
    },
    {
        date: '2021 - 2022',
        title: 'Frontend Developer',
        company: 'Creative Web Agency',
        description: 'Created stunning user interfaces using modern frameworks. Collaborated with designers to bring creative visions to life through clean, maintainable code.'
    },
    {
        date: '2020 - 2021',
        title: 'Junior Developer',
        company: 'StartUp Labs',
        description: 'Started my professional journey building web applications. Learned best practices in software development and gained experience with various technologies.'
    },
    {
        date: '2016 - 2020',
        title: 'Computer Science Degree',
        company: 'University of Technology',
        description: 'Graduated with honors. Specialized in software engineering and web development. Participated in multiple hackathons and coding competitions.'
    }
];

// Function to create timeline items
function loadTimeline() {
    const timeline = document.getElementById('timeline');
    
    timelineData.forEach((item, index) => {
        setTimeout(() => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.style.animationDelay = `${index * 0.2}s`;
            
            timelineItem.innerHTML = `
                <div class="timeline-content">
                    <div class="timeline-date">${item.date}</div>
                    <h3>${item.title}</h3>
                    <h4 style="color: var(--text-light); margin-bottom: 0.5rem;">${item.company}</h4>
                    <p>${item.description}</p>
                </div>
                <div class="timeline-dot"></div>
            `;
            
            timeline.appendChild(timelineItem);
        }, index * 200); // Stagger the loading animation
    });
}

// Load timeline when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadTimeline();
});

// ==================== Smooth Scroll Enhancement ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ==================== Scroll Animation Observer ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe project cards
document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// ==================== Active Navigation Highlight ====================
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.style.color = 'var(--text-color)';
            });
            if (navLink) {
                navLink.style.color = 'var(--primary-color)';
            }
        }
    });
});

// ==================== Add Typing Effect to Hero Section ====================
document.addEventListener('DOMContentLoaded', () => {
    const subtitle = document.querySelector('.subtitle');
    if (subtitle) {
        const text = subtitle.textContent;
        subtitle.textContent = '';
        subtitle.style.opacity = '1';
        
        let index = 0;
        function typeWriter() {
            if (index < text.length) {
                subtitle.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 50);
            }
        }
        
        setTimeout(typeWriter, 500);
    }
});