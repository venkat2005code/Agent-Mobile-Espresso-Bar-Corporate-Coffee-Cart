document.addEventListener('DOMContentLoaded', () => {
    // Active Nav Link Logic
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    // Remove query parameters or hashes if present
    const cleanPath = currentPath.split('?')[0].split('#')[0];
    
    const navLinks = document.querySelectorAll('.nav-link, .dropdown-menu a');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && href === cleanPath) {
            link.classList.add('active');
            // If it's inside a dropdown, highlight the parent nav item too
            const parentDropdown = link.closest('.dropdown');
            if (parentDropdown) {
                const parentLink = parentDropdown.querySelector('.nav-link');
                if (parentLink) parentLink.classList.add('active');
            }
        }
    });

    // Mobile Menu Logic
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const mobileClose = document.querySelector('.mobile-menu-close');
    const navWrapper = document.querySelector('.nav-wrapper');
    
    if (mobileToggle && navWrapper) {
        mobileToggle.addEventListener('click', () => {
            navWrapper.classList.add('open');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
        
        mobileClose.addEventListener('click', () => {
            navWrapper.classList.remove('open');
            document.body.style.overflow = '';
        });
    }

    // 1. RTL/LTR Toggle Logic
    const dirToggleBtn = document.getElementById('dir-toggle');
    const dirText = dirToggleBtn.querySelector('.dir-text');
    const htmlEl = document.documentElement;

    const updateDirDisplay = () => {
        const currentDir = htmlEl.getAttribute('dir');
        dirText.textContent = currentDir === 'rtl' ? 'RTL' : 'LTR';
    };

    // Initial load
    updateDirDisplay();

    dirToggleBtn.addEventListener('click', () => {
        const currentDir = htmlEl.getAttribute('dir');
        const newDir = currentDir === 'ltr' ? 'rtl' : 'ltr';
        htmlEl.setAttribute('dir', newDir);
        updateDirDisplay();
    });

    // 2. Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const iconDark = themeToggleBtn.querySelector('.theme-icon-dark');
    const iconLight = themeToggleBtn.querySelector('.theme-icon-light');
    
    // Check local storage for theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    htmlEl.setAttribute('data-theme', savedTheme);
    updateThemeIcons(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        htmlEl.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcons(newTheme);
    });

    function updateThemeIcons(theme) {
        if (theme === 'dark') {
            iconDark.style.display = 'none';
            iconLight.style.display = 'block';
        } else {
            iconDark.style.display = 'block';
            iconLight.style.display = 'none';
        }
    }

    // 3. Dynamic Quoting Engine Logic
    const guestsInput = document.getElementById('guests');
    if (guestsInput) {
        const guestsValDisplay = document.getElementById('guests-val');
        const durationSelect = document.getElementById('duration');
        const packageSelect = document.getElementById('package');
        const addonBranded = document.getElementById('addon-branded');
        const addonPastry = document.getElementById('addon-pastry');
        const quoteTotalDisplay = document.getElementById('quote-total');

        const calculateQuote = () => {
            const guests = parseInt(guestsInput.value);
            const duration = parseInt(durationSelect.value);
            const pkg = packageSelect.value;
            
            // Base costs
            let baseRatePerHour = 100; // Base rate for baristas/cart
            let costPerGuest = 0;

            // Package multipliers/costs
            if (pkg === 'standard') {
                costPerGuest = 4;
            } else if (pkg === 'premium') {
                costPerGuest = 6;
                baseRatePerHour = 120; // more complex setup
            } else if (pkg === 'elite') {
                costPerGuest = 9;
                baseRatePerHour = 150; // top tier baristas/equipment
            }

            // Calculate base + guest consumption
            let total = (baseRatePerHour * duration) + (guests * costPerGuest);

            // Add-ons
            if (addonBranded.checked) {
                total += 75; // Flat fee for branded cups
            }
            if (addonPastry.checked) {
                total += (guests * 3); // $3 per guest for pastries
            }

            // Animate counter for premium feel
            animateValue(quoteTotalDisplay, parseInt(quoteTotalDisplay.innerText.replace(/,/g, '')) || 0, total, 500);
        };

        // Animate number counting up
        function animateValue(obj, start, end, duration) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                obj.innerHTML = Math.floor(progress * (end - start) + start).toLocaleString();
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }

        // Update guest value display and calculate when slider moves
        guestsInput.addEventListener('input', (e) => {
            guestsValDisplay.textContent = e.target.value;
            calculateQuote();
        });

        // Event listeners for other inputs
        durationSelect.addEventListener('change', calculateQuote);
        packageSelect.addEventListener('change', calculateQuote);
        addonBranded.addEventListener('change', calculateQuote);
        addonPastry.addEventListener('change', calculateQuote);

        // Initial calculation
        calculateQuote();
    }
    
    // Sticky header shadow on scroll
    const header = document.querySelector('.site-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.style.boxShadow = 'var(--shadow)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // 4. FAQ Accordion Logic
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const icon = question.querySelector('i');
            
            // Toggle display
            if (answer.style.display === 'block') {
                answer.style.display = 'none';
                if(icon) icon.style.transform = 'rotate(0deg)';
            } else {
                answer.style.display = 'block';
                if(icon) icon.style.transform = 'rotate(180deg)';
            }
        });
    });
});


// Highlight active nav link
document.addEventListener("DOMContentLoaded", () => {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll(".nav-link");
    
    navLinks.forEach(link => {
        // Handle exact matches or if we are at root / index.html
        if (link.getAttribute("href") === currentPath.split("/").pop() || 
            (currentPath.endsWith("/") && link.getAttribute("href") === "index.html")) {
            link.classList.add("active");
            
            // If it is a dropdown item, also highlight the parent dropdown toggle
            const dropdown = link.closest(".dropdown");
            if (dropdown) {
                const parentLink = dropdown.querySelector(".nav-link");
                if (parentLink) parentLink.classList.add("active");
            }
        }
    });
});
