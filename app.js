// --- 1. Interactive Particle Background ---
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particlesArray = [];
const colors = ['#f3000c', '#ffffff', 'rgba(243, 0, 12, 0.5)', 'rgba(255, 255, 255, 0.3)'];

// Mouse Position
const mouse = {
    x: null,
    y: null,
    radius: 120
};

window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
});

// Set Canvas Size
function setCanvasSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
setCanvasSize();
window.addEventListener('resize', () => {
    setCanvasSize();
    initParticles();
});

// Particle Constructor
class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }

    // Draw particle
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
    }

    // Update particle position & handle mouse interaction
    update() {
        // Bounce off edges
        if (this.x > canvas.width || this.x < 0) {
            this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.directionY = -this.directionY;
        }

        // Mouse collision
        if (mouse.x !== null && mouse.y !== null) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < mouse.radius + this.size) {
                if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
                    this.x += 3;
                }
                if (mouse.x > this.x && this.x > this.size * 10) {
                    this.x -= 3;
                }
                if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
                    this.y += 3;
                }
                if (mouse.y > this.y && this.y > this.size * 10) {
                    this.y -= 3;
                }
            }
        }

        // Move particle
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
    }
}

// Populate particle array
function initParticles() {
    particlesArray = [];
    let numberOfParticles = (canvas.width * canvas.height) / 14000;
    numberOfParticles = Math.min(numberOfParticles, 120); // Cap at 120 particles for performance

    for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 2) + 1;
        let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 0.4) - 0.2;
        let directionY = (Math.random() * 0.4) - 0.2;
        let color = colors[Math.floor(Math.random() * colors.length)];

        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

// Connect particles with lines
function connect() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let dx = particlesArray[a].x - particlesArray[b].x;
            let dy = particlesArray[a].y - particlesArray[b].y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 130) {
                opacityValue = 1 - (distance / 130);
                // Gradient line based on accent colors
                ctx.strokeStyle = `rgba(255, 51, 68, ${opacityValue * 0.12})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
    }
}

// Animation Loop
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
    connect();
    requestAnimationFrame(animate);
}

initParticles();
animate();


// --- 2. Sticky Header ---
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});


// --- 3. Navigation Toggle & Active Links ---
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
    // Simple bar transformation for burger menu
    const bars = menuToggle.querySelectorAll('.bar');
    if (menuToggle.classList.contains('active')) {
        bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
    } else {
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
    }
});

// Close menu on click link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
        const bars = menuToggle.querySelectorAll('.bar');
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});


// --- 4. Portfolio Filters ---
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Toggle active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            const category = item.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                item.style.display = 'block';
                // Trigger smooth fade-in
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.85)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});


// --- 5. Animate Stats Counters ---
const statNumbers = document.querySelectorAll('.stat-number');
let statsAnimated = false;

function animateStats() {
    statNumbers.forEach(stat => {
        const target = +stat.getAttribute('data-target');
        const updateCount = () => {
            const current = +stat.innerText;
            const increment = target / 40; // speed adjustments

            if (current < target) {
                stat.innerText = Math.ceil(current + increment);
                setTimeout(updateCount, 30);
            } else {
                stat.innerText = target;
            }
        };
        updateCount();
    });
}

// Intersection Observer for stats
const statsSection = document.getElementById('about');
const observerOptions = {
    root: null,
    threshold: 0.3
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            animateStats();
            statsAnimated = true;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

if (statsSection) {
    observer.observe(statsSection);
}


// --- 6. Portfolio Modal Logic ---
const projectsData = {
    1: {
        title: "NeuralCore AI v2.5",
        category: "Teknologi",
        desc: "Sistem kecerdasan buatan berbasis NLP (Natural Language Processing) tingkat lanjut yang didesain khusus untuk mengotomatisasi pengolahan analitik dokumen skala besar pada perusahaan enterprise. Dilengkapi arsitektur model transformer terbaru.",
        client: "AetherCorp Indo",
        year: "2026",
        classBg: "tech-bg",
        visualText: "AI Engine",
        tags: ["Python", "TensorFlow", "Cloud API", "NLP"]
    },
    2: {
        title: "E-Commerce Glassmorphism",
        category: "Web Development",
        desc: "Sebuah platform web e-commerce next-generation berkinerja tinggi yang memadukan UI Glassmorphism mewah dengan aset visual 3D interaktif. Dibangun dengan framework Next.js demi optimasi SEO maksimal.",
        client: "Vela Studio",
        year: "2025",
        classBg: "web-bg",
        visualText: "Web Platform",
        tags: ["Next.js", "Three.js", "Vanilla CSS", "React"]
    },
    3: {
        title: "Rogue Run: Cyberpunk",
        category: "Game Development",
        desc: "Game platformer aksi bergaya retro-futuristik cyberpunk 2D yang berjalan mulus di browser. Menyuguhkan mekanika combat responsif, sistem level acak (roguelike), dan musik synthwave imersif.",
        client: "Walker Games",
        year: "2026",
        classBg: "game-bg",
        visualText: "Rogue Run",
        tags: ["Unity 3D", "C#", "WebGL", "FMOD"]
    },
    4: {
        title: "Shadow Bound",
        category: "Game Development",
        desc: "Game turn-based tactical RPG multipemain yang menawarkan visual rendering 2.5D memukau dengan sistem ekonomi berbasis player-driven dan mode pertarungan kompetitif di platform PC (Steam).",
        client: "BytePlay Inc.",
        year: "2025",
        classBg: "game-bg-2",
        visualText: "Shadow Bound",
        tags: ["Unreal Engine", "C++", "Steam API", "Blueprints"]
    }
};

const projectModal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalVisual = document.getElementById('modalVisual');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalClient = document.getElementById('modalClient');
const modalYear = document.getElementById('modalYear');
const modalTechTags = document.getElementById('modalTechTags');

document.querySelectorAll('.view-project-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const item = e.target.closest('.portfolio-item');
        const id = item.getAttribute('data-id');
        const data = projectsData[id];
        
        if (data) {
            // Setup content
            modalVisual.className = `modal-visual ${data.classBg}`;
            modalVisual.innerText = data.visualText;
            modalCategory.innerText = data.category.toUpperCase();
            modalTitle.innerText = data.title;
            modalDesc.innerText = data.desc;
            modalClient.innerText = data.client;
            modalYear.innerText = data.year;
            
            // Setup tags
            modalTechTags.innerHTML = '';
            data.tags.forEach(t => {
                const span = document.createElement('span');
                span.innerText = t;
                modalTechTags.appendChild(span);
            });
            
            // Open modal
            projectModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // lock scroll
        }
    });
});

// Close modal handlers
function closeModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = ''; // unlock scroll
}

modalClose.addEventListener('click', closeModal);
projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        closeModal();
    }
});


// --- 7. Form Submission Simulation ---
const contactForm = document.getElementById('interactiveContactForm');
const submitBtn = document.getElementById('submitBtn');
const formFeedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Visual button state loading
    submitBtn.innerText = 'Mengirim...';
    submitBtn.disabled = true;

    // Simulate Network Request
    setTimeout(() => {
        // Reset states
        contactForm.reset();
        submitBtn.innerText = 'Kirim Pesan';
        submitBtn.disabled = false;

        // Show Success Feedback
        formFeedback.innerText = 'Terima kasih! Pesan Anda telah sukses dikirim. Tim kami akan segera menghubungi Anda.';
        formFeedback.className = 'form-feedback success';
        
        // Hide feedback after 5 seconds
        setTimeout(() => {
            formFeedback.className = 'form-feedback hidden';
        }, 5000);
    }, 1800);
});

// --- 8. Scroll Logo Animation ---
const logoImg = document.querySelector('.logo-img img');
window.addEventListener('scroll', () => {
    // Hitung persentase scroll dari 0 ke 1 berdasarkan scrollY (jarak scroll 300px)
    const scrollPercent = Math.min(window.scrollY / 300, 1);
    
    // Logo akan bergeser horizontal ke kanan (max 60px) dan berputar (max 360 derajat)
    const maxTranslate = 60; 
    const translateVal = scrollPercent * maxTranslate;
    const rotateVal = scrollPercent * 360;
    
    // Terapkan transform secara real-time
    logoImg.style.transform = `translateX(${translateVal}px) rotate(${rotateVal}deg)`;
});

// --- 9. Custom Cursor & Magnetic Elements ---
const customCursor = document.getElementById('customCursor');
const cursorFollower = document.getElementById('cursorFollower');

if(customCursor && cursorFollower) {
    document.addEventListener('mousemove', (e) => {
        customCursor.style.left = e.clientX + 'px';
        customCursor.style.top = e.clientY + 'px';
        
        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top = e.clientY + 'px';
    });

    const interactiveEls = document.querySelectorAll('a, button, .service-card, .portfolio-item');
    interactiveEls.forEach(el => {
        el.addEventListener('mouseenter', () => {
            customCursor.classList.add('hover');
            cursorFollower.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            customCursor.classList.remove('hover');
            cursorFollower.classList.remove('hover');
            // Reset magnetic effect for buttons
            if(el.classList.contains('btn')) {
                el.style.transform = '';
            }
        });
        
        // Magnetic Button Effect
        if(el.classList.contains('btn')) {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            });
        }
    });
}

// --- 10. Scroll Reveal Animation ---
const revealElements = document.querySelectorAll('.reveal');
if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));
}

