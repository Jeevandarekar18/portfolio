
// ==========================================
// 1. MOBILE NAVIGATION MENU
// ==========================================

const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.navbar a');

if (menuIcon && navbar) {
    menuIcon.addEventListener('click', () => {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    });
}

// Close menu when a navigation link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    });
});


// ==========================================
// 2. SCROLL SECTION & ACTIVE NAVIGATION
// ==========================================

const sections = document.querySelectorAll('section');

function handleScroll() {

    const scrollPosition = window.scrollY;

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            // Active navigation link
            navLinks.forEach(link => {
                link.classList.remove('active');

                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });

            // Section animation
            section.classList.add('show-animate');

        } else {

            // Repeat animation when scrolling back
            section.classList.remove('show-animate');

        }

    });


    // ==========================================
    // 3. STICKY HEADER
    // ==========================================

    const header = document.querySelector('.header');

    if (header) {
        header.classList.toggle('sticky', scrollPosition > 100);
    }


    // ==========================================
    // 4. CLOSE MOBILE MENU ON SCROLL
    // ==========================================

    if (menuIcon && navbar) {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    }


    // ==========================================
    // 5. FOOTER ANIMATION
    // ==========================================

    const footer = document.querySelector('footer');

    if (footer) {
        const pageBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 2;

        footer.classList.toggle('show-animate', pageBottom);
    }

}

// Listen for scrolling
window.addEventListener('scroll', handleScroll);

// Run once when page loads
handleScroll();


// =====================================
// CONTACT FORM VALIDATION
// =====================================

const contact = document.querySelector('#contactForm');

if (contactForm) {

    contactForm.addEventListener('submit', function(event) {

        const name = contactForm.querySelector('[name="name"]').value.trim();
        const email = contactForm.querySelector('[name="email"]').value.trim();
        const phone = contactForm.querySelector('[name="phone"]').value.trim();
        const subject = contactForm.querySelector('[name="subject"]').value.trim();
        const message = contactForm.querySelector('[name="message"]').value.trim();

        const formMessage = document.querySelector('#formMessage');

        // Check empty fields
        if (!name || !email || !phone || !subject || !message) {
            event.preventDefault();
            formMessage.textContent = 'Please fill in all fields.';
            formMessage.style.color = 'red';
            return;
        }

        // Check mobile number
        if (!/^[0-9]{10}$/.test(phone)) {
            event.preventDefault();
            formMessage.textContent = 'Please enter a valid 10-digit mobile number.';
            formMessage.style.color = 'red';
            return;
        }

        // Check email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            event.preventDefault();
            formMessage.textContent = 'Please enter a valid email address.';
            formMessage.style.color = 'red';
            return;
        }

        // Check message length
        if (message.length < 10) {
            event.preventDefault();
            formMessage.textContent = 'Message must contain at least 10 characters.';
            formMessage.style.color = 'red';
            return;
        }

        // Allow valid form to submit to contact.php
        formMessage.textContent = 'Sending your message...';
        formMessage.style.color = '#00abf0';

    });
}


// =====================================
// CONTACT FORM AJAX SUBMISSION
// =====================================

const contactForm = document.querySelector('#contactForm');
const toast = document.querySelector('#toast');
const toastMessage = document.querySelector('#toastMessage');
const submitBtn = document.querySelector('#submitBtn');

let toastTimer;

function showToast(message, isError = false) {

    toastMessage.textContent = message;

    toast.classList.add('show');
    toast.classList.toggle('error', isError);

    const icon = toast.querySelector('i');

    icon.className = isError
        ? 'bx bx-error-circle'
        : 'bx bx-check-circle';

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}


if (contactForm) {

    contactForm.addEventListener('submit', async function(event) {

        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        try {

            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Server error: ' + response.status);
            }

            const result = await response.json();

            if (result.success) {

                // Clear form
                contactForm.reset();

                // Scroll to top
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });

                // Show success notification
                showToast('Message sent successfully!');

            } else {

                showToast(
                    result.message || 'Unable to send message.',
                    true
                );

            }

        } catch (error) {

            console.error(error);
            showToast('Something went wrong. Please try again.', true);

        } finally {

            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';

        }

    });

}



