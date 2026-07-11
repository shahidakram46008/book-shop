/**
 * JavaScript for "اویس اینڈ عبدالرؤف بک شاپ / بک ڈپو"
 * Handles interactive filters, mobile responsiveness, and WhatsApp order routing.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Toggle hamburger icon if using Font Awesome classes
            const icon = hamburger.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('active')) {
                    icon.className = 'fas fa-times';
                } else {
                    icon.className = 'fas fa-bars';
                }
            }
        });

        // Close menu when clicking links & switch active tab
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = hamburger.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';

                // Update active class
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });
    }

    // 2. Book Showcase Category Filtering
    const tabButtons = document.querySelectorAll('.tab-btn');
    const bookCards = document.querySelectorAll('.book-card');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tabButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            bookCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'flex';
                    // Trigger reflow for animation
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        card.style.transition = 'all 0.4s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 3. Contact Form Submission via WhatsApp
    const contactForm = document.getElementById('urdu-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('user-name').value.trim();
            const phone = document.getElementById('user-phone').value.trim();
            const service = document.getElementById('user-service').value;
            const message = document.getElementById('user-message').value.trim();

            if (!name || !phone || !message) {
                alert('براہ کرم تمام لازمی فیلڈز پُر کریں۔');
                return;
            }

            // Target number: 0305-4080172 (Professor Owais Javed) -> 923054080172
            const targetPhone = '923054080172';
            
            // Format WhatsApp Urdu message template
            const templateText = 
`*اویس اینڈ عبدالرؤف بک شاپ*
--------------------------------
*نئی انکوائری / پیغام*

*نام:* ${name}
*رابطہ نمبر:* ${phone}
*دلچسپی کا شعبہ:* ${service}

*تفصیل:*
${message}
--------------------------------
یہ پیغام ویب سائٹ سے بھیجا گیا ہے۔`;

            const encodedText = encodeURIComponent(templateText);
            const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodedText}`;

            // Open in new window
            window.open(whatsappUrl, '_blank');
        });
    }

    // 4. Custom Book Order WhatsApp Action Linker
    window.orderBookViaWhatsApp = function(title, price, imageSource = '') {
        const targetPhone = '923054080172'; // Professor Owais Javed
        
        const templateText = 
`*اویس اینڈ عبدالرؤف بک شاپ*
--------------------------------
*کتاب آرڈر کرنے کی درخواست*

*کتاب کا نام:* ${title}
*قیمت:* ${price}

میں یہ کتاب خریدنا چاہتا ہوں/چاہتی ہوں۔ براہ کرم دستیابی اور آرڈر کی تصدیق کی تفصیلات بتائیں۔
--------------------------------
شکریہ!`;

        const encodedText = encodeURIComponent(templateText);
        const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodedText}`;
        window.open(whatsappUrl, '_blank');
    };
});
