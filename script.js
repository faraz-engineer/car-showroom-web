
document.addEventListener('DOMContentLoaded', function () {
    const cursor = document.querySelector('.custom-cursor');
    const hoverElements = document.querySelectorAll('button, a, .cursor-pointer');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-hover');
        });
        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-hover');
        });
    });
});


document.addEventListener('DOMContentLoaded', function () {
    let currentSlide = 0;
    const slides = document.querySelector('.car-slides');
    const dots = document.querySelectorAll('.slider-dot');
    const totalSlides = document.querySelectorAll('.car-slide').length;

    function updateSlider() {
        slides.style.transform = `translateX(-${currentSlide * 100}%)`;
        dots.forEach((dot, index) => {
            dot.classList.toggle('bg-primary', index === currentSlide);
            dot.classList.toggle('bg-gray-500', index !== currentSlide);
        });
    }

    document.getElementById('nextSlide').addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    });

    document.getElementById('prevSlide').addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlider();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            updateSlider();
        });
    });

    setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    }, 5000);

    updateSlider();
});

document.addEventListener('DOMContentLoaded', function () {
    gsap.registerPlugin(ScrollTrigger);
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
    // Progress bar animation
    gsap.to("#progressBar", {
        scaleX: 1,
        transformOrigin: "left",
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3
        }
    });
    // Hero text animations
    gsap.timeline({
        scrollTrigger: {
            trigger: "#home",
            start: "top center",
            end: "bottom center"
        }
    })
        .from(".performance-badge", { y: 50, opacity: 0, duration: 1 })
        .from("h1", { y: 100, opacity: 0, duration: 1.2 }, "-=0.8")
        .from("p", { y: 50, opacity: 0, duration: 1 }, "-=0.6")
        .from("button", { y: 30, opacity: 0, duration: 0.8, stagger: 0.2 }, "-=0.4");
    // Car model cards animation
    gsap.from(".car-model-card", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
            trigger: "#models",
            start: "top 80%",
            end: "bottom 20%"
        }
    });
    // Spec cards animation
    gsap.from(".spec-card", {
        x: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        scrollTrigger: {
            trigger: "#specs",
            start: "top 80%"
        }
    });
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, { duration: 1.5, scrollTo: target, ease: "power2.inOut" });
            }
        });
    });
});


document.addEventListener('DOMContentLoaded', function () {
    // Interactive hotspots
    document.querySelectorAll('.interactive-hotspot').forEach(hotspot => {
        hotspot.addEventListener('click', function () {
            const info = this.getAttribute('data-info');
            // Create tooltip
            const tooltip = document.createElement('div');
            tooltip.className = 'absolute bg-black text-white px-4 py-2 rounded-lg text-sm z-50';
            tooltip.textContent = info;
            tooltip.style.top = '-40px';
            tooltip.style.left = '50%';
            tooltip.style.transform = 'translateX(-50%)';
            this.appendChild(tooltip);
            // Remove tooltip after 3 seconds
            setTimeout(() => {
                if (tooltip.parentNode) {
                    tooltip.parentNode.removeChild(tooltip);
                }
            }, 3000);
        });
    });
    // Color picker functionality
    document.querySelectorAll('.bg-red-500, .bg-blue-500, .bg-yellow-500, .bg-black, .bg-white').forEach(colorButton => {
        colorButton.addEventListener('click', function () {
            // Remove border from all color buttons
            document.querySelectorAll('.bg-red-500, .bg-blue-500, .bg-yellow-500, .bg-black, .bg-white').forEach(btn => {
                btn.classList.remove('border-2', 'border-white');
            });
            // Add border to selected color
            this.classList.add('border-2', 'border-white');
        });
    });
    // 3D control buttons
    document.querySelectorAll('.car-viewer button').forEach(button => {
        button.addEventListener('click', function () {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
});

document.addEventListener('DOMContentLoaded', function () {
    // Lazy loading for images
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    images.forEach(img => imageObserver.observe(img));
    // Performance monitoring
    let frameCount = 0;
    let lastTime = performance.now();
    function checkPerformance() {
        frameCount++;
        const currentTime = performance.now();
        if (currentTime - lastTime >= 1000) {
            const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
            // Adjust quality based on FPS
            if (fps < 30) {
                document.body.classList.add('low-performance');
            } else {
                document.body.classList.remove('low-performance');
            }
            frameCount = 0;
            lastTime = currentTime;
        }
        requestAnimationFrame(checkPerformance);
    }
    checkPerformance();
});
