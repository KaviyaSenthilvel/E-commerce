    //header nav bar

    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-link").forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
     
        // Typewriter
        document.addEventListener('DOMContentLoaded', () => {
            const textElement = document.getElementById('typewriter');
            const phrases = ["AmTrue.", "AmTrue is Natural.", "AmTrue is Safe.", "AmTrue is You."];
            let phraseIndex = 0, charIndex = 0, isDeleting = false;

            function type() {
                const currentPhrase = phrases[phraseIndex];
                if (isDeleting) {
                    textElement.textContent = currentPhrase.substring(0, charIndex - 1);
                    charIndex--;
                } else {
                    textElement.textContent = currentPhrase.substring(0, charIndex + 1);
                    charIndex++;
                }
                if (!isDeleting && charIndex === currentPhrase.length) {
                    isDeleting = true; setTimeout(type, 2000);
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; setTimeout(type, 500);
                } else {
                    setTimeout(type, isDeleting ? 50 : 150);
                }
            }
            type();
            
            // Animation Observer - Updated to watch all new animation classes
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            }, { threshold: 0.1 });

            const animatedElements = document.querySelectorAll('.anim-fade-up, .anim-slide-left, .anim-slide-right, .anim-zoom-in, .anim-blur');
            animatedElements.forEach(el => observer.observe(el));
        });


        document.addEventListener("click", function(e) {

    // Detect click on hamburger (header::after)
    if (e.target === document.querySelector(".header::after")) {
        return; // pseudo-element can't be caught directly
    }

    // Manual detection using header click
    if (e.target.closest(".header")) {
        let menu = document.querySelector(".mobile-menu");
        if (menu.style.display === "flex") {
            menu.style.display = "none";
        } else {
            menu.style.display = "flex";
        }
    }
});


