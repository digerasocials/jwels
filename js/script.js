/* ==========================================================================
   JWELS GOLD & DIAMONDS - CORE WEB APPLICATION JS CONTROLLER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Custom Luxury Dual-Dot Cursor Trail (Ultra-Smooth hardware accelerated GPU transforms)
    const cursorOuter = document.getElementById('customCursor');
    const cursorInner = document.getElementById('customCursorDot');
    
    let mouseX = 0, mouseY = 0;
    let outerX = 0, outerY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        // Fast, fluid Linear Interpolation (LERP) for modern responsiveness (0.28 factor)
        outerX += (mouseX - outerX) * 0.28;
        outerY += (mouseY - outerY) * 0.28;
        
        if (cursorInner) {
            cursorInner.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
        }
        if (cursorOuter) {
            cursorOuter.style.transform = `translate3d(${outerX}px, ${outerY}px, 0) translate(-50%, -50%)`;
        }
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Trigger cursor scaling & glow states on hovering interactive objects
    const hoverElements = document.querySelectorAll('a, button, input[type="range"], select, .collection-card-item, .gallery-item, .social-grid-card');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });


    // 3. Sticky Glassmorphic Navbar & Active Link Observer
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // Detect which section is in view and highlight the navbar links
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const sectionObserverOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies screen center
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, sectionObserverOptions);

    sections.forEach(section => sectionObserver.observe(section));


    // 4. Mobile Navigation Drawer menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerCloseBtn = document.getElementById('drawerCloseBtn');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    if (mobileMenuBtn && mobileDrawer) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileDrawer.classList.add('open');
            document.body.style.overflow = 'hidden'; // Lock background scroll
        });
    }

    const closeDrawer = () => {
        if (mobileDrawer) {
            mobileDrawer.classList.remove('open');
            document.body.style.overflow = 'auto'; // Release scroll lock
        }
    };

    if (drawerCloseBtn) {
        drawerCloseBtn.addEventListener('click', closeDrawer);
    }

    drawerLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
    });


    // 5. Interactive Filterable Collections Showcase
    const filterTabs = document.querySelectorAll('.btn-filter-tab');
    const collectionCards = document.querySelectorAll('.collection-card-item');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Set active class on clicked tab
            filterTabs.forEach(btn => btn.classList.remove('active'));
            tab.classList.add('active');

            const filterValue = tab.getAttribute('data-filter');

            // Animate card items out with transition
            collectionCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9) translateY(20px)';
            });

            // Wait for fade out, then rearrange and fade in
            setTimeout(() => {
                collectionCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    if (filterValue === 'all' || cardCategory === filterValue) {
                        card.style.display = 'flex';
                        // Trigger reflow to restart transition
                        void card.offsetWidth; 
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1) translateY(0)';
                    } else {
                        card.style.display = 'none';
                    }
                });
            }, 300);
        });
    });


    // 6. Interactive Gold savings scheme calculator (Self-Contained Local Submissions)
    const monthlyInstallmentInput = document.getElementById('monthlyInstallment');
    const installmentValueDisplay = document.getElementById('installmentValue');
    const totalContributionDisplay = document.getElementById('totalContribution');
    const bonusRewardDisplay = document.getElementById('bonusReward');
    const maturityValueDisplay = document.getElementById('maturityValue');
    const joinSchemeBtn = document.getElementById('joinSchemeBtn');
    const schemeSuccess = document.getElementById('schemeSuccess');

    const formatCurrency = (val) => {
        return '₹' + Number(val).toLocaleString('en-IN');
    };

    const updateCalculatorOutputs = () => {
        if (!monthlyInstallmentInput) return;
        
        const installment = parseInt(monthlyInstallmentInput.value);
        
        // Jwels Advance Booking Scheme logic:
        // Installment runs for 11 months
        const contribution = installment * 11;
        // Jwels matches exactly 1 full month installment as bonus
        const bonus = installment;
        const maturityValue = contribution + bonus;

        // Update values in display
        if (installmentValueDisplay) installmentValueDisplay.textContent = formatCurrency(installment);
        if (totalContributionDisplay) totalContributionDisplay.textContent = formatCurrency(contribution);
        if (bonusRewardDisplay) bonusRewardDisplay.textContent = formatCurrency(bonus);
        if (maturityValueDisplay) maturityValueDisplay.textContent = formatCurrency(maturityValue);
    };

    if (monthlyInstallmentInput) {
        monthlyInstallmentInput.addEventListener('input', updateCalculatorOutputs);
        updateCalculatorOutputs();
    }

    // Handle local scheme register button click
    if (joinSchemeBtn) {
        joinSchemeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Hide the CTA button and slide out inputs to represent premium booking
            joinSchemeBtn.style.display = 'none';
            if (monthlyInstallmentInput) {
                monthlyInstallmentInput.disabled = true;
                monthlyInstallmentInput.style.opacity = '0.5';
            }
            if (schemeSuccess) {
                schemeSuccess.style.display = 'block';
            }
        });
    }


    // 7. Interactive Branded Lightbox Modal (Self-Contained Inquiry Form)
    const detailsModal = document.getElementById('detailsModal');
    const modalImg = document.getElementById('modalImg');
    const modalFallbackDiv = document.getElementById('modalFallbackDiv');
    const modalFallbackLabel = document.getElementById('modalFallbackLabel');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalOverlay = document.getElementById('modalOverlay');

    const modalInquiryForm = document.getElementById('modalInquiryForm');
    const modalInquirySuccess = document.getElementById('modalInquirySuccess');

    const openModal = (imgSrc, title, desc) => {
        if (!detailsModal) return;

        // Reset form visual states
        if (modalInquiryForm) modalInquiryForm.style.display = 'flex';
        if (modalInquirySuccess) modalInquirySuccess.style.display = 'none';

        // Reset image panels & fallback indicators
        if (imgSrc.startsWith('fallback-') || imgSrc === 'fallback-gold' || imgSrc === 'fallback-red' || imgSrc === 'fallback-dark') {
            if (modalImg) modalImg.style.display = 'none';
            if (modalFallbackDiv) {
                modalFallbackDiv.style.display = 'flex';
                if (imgSrc === 'fallback-red') {
                    modalFallbackDiv.className = 'modal-image-fallback-div fallback-red';
                    if (modalFallbackLabel) modalFallbackLabel.textContent = 'Bridal Heritage';
                } else if (imgSrc === 'fallback-dark') {
                    modalFallbackDiv.className = 'modal-image-fallback-div fallback-dark';
                    if (modalFallbackLabel) modalFallbackLabel.textContent = 'Investment Grade';
                } else {
                    modalFallbackDiv.className = 'modal-image-fallback-div fallback-gold';
                    if (modalFallbackLabel) modalFallbackLabel.textContent = 'Elegant Creation';
                }
            }
        } else {
            if (modalFallbackDiv) modalFallbackDiv.style.display = 'none';
            if (modalImg) {
                modalImg.style.display = 'block';
                modalImg.setAttribute('src', imgSrc);
                modalImg.setAttribute('alt', title);
            }
        }

        // Set title and description
        if (modalTitle) modalTitle.textContent = title;
        if (modalDesc) modalDesc.textContent = desc;

        // Activate Modal Overlay
        detailsModal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Disable background scrolling
    };

    const closeModal = () => {
        if (detailsModal) {
            detailsModal.classList.remove('open');
            document.body.style.overflow = 'auto'; // Re-enable scroll
        }
    };

    // Attach click listeners to Collections Card "View Details" & "Inquire" buttons
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const imgSrc = btn.getAttribute('data-image');
            const title = btn.getAttribute('data-title');
            const desc = btn.getAttribute('data-desc');
            openModal(imgSrc, title, desc);
        });
    });

    // Attach click listeners to Gallery Items directly
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.getAttribute('data-image');
            const title = item.getAttribute('data-title');
            const desc = item.getAttribute('data-desc');
            openModal(imgSrc, title, desc);
        });
    });

    // Modal closing listeners
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    // Modal inquiry form submit handling (self-contained local receipt)
    if (modalInquiryForm) {
        modalInquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Read inputs
            const nameInput = document.getElementById('inquiryName');
            const phoneInput = document.getElementById('inquiryPhone');

            if (nameInput && phoneInput) {
                // Clear fields for visual sanity
                nameInput.value = '';
                phoneInput.value = '';
            }

            // Animate forms out, success panel in
            modalInquiryForm.style.display = 'none';
            if (modalInquirySuccess) {
                modalInquirySuccess.style.display = 'block';
            }
        });
    }


    // 8. Dedicated Curator Consultation Booking Modal & Interactive CTAs
    const bookingModal = document.getElementById('bookingModal');
    const bookingModalOverlay = document.getElementById('bookingModalOverlay');
    const bookingModalCloseBtn = document.getElementById('bookingModalCloseBtn');
    const luxuryBookingForm = document.getElementById('luxuryBookingForm');
    const bookingSuccess = document.getElementById('bookingSuccess');
    const bookingServiceSelect = document.getElementById('bookingService');

    const openBookingModal = (defaultService = '') => {
        if (!bookingModal) return;

        // Reset visual state
        if (luxuryBookingForm) luxuryBookingForm.style.display = 'flex';
        if (bookingSuccess) bookingSuccess.style.display = 'none';

        // Select the service context if provided
        if (bookingServiceSelect && defaultService) {
            for (let i = 0; i < bookingServiceSelect.options.length; i++) {
                if (bookingServiceSelect.options[i].value === defaultService) {
                    bookingServiceSelect.selectedIndex = i;
                    break;
                }
            }
        } else if (bookingServiceSelect) {
            bookingServiceSelect.selectedIndex = 0; // Reset
        }

        bookingModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    const closeBookingModal = () => {
        if (bookingModal) {
            bookingModal.classList.remove('open');
            document.body.style.overflow = 'auto';
        }
    };

    // Attach click events on all booking triggers
    const bookingTriggers = document.querySelectorAll('.btn-trigger-booking');
    bookingTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const serviceContext = trigger.getAttribute('data-service') || '';
            openBookingModal(serviceContext);
        });
    });

    if (bookingModalCloseBtn) bookingModalCloseBtn.addEventListener('click', closeBookingModal);
    if (bookingModalOverlay) bookingModalOverlay.addEventListener('click', closeBookingModal);

    // Form submit listener (private booking concierge receipt)
    if (luxuryBookingForm) {
        luxuryBookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const bName = document.getElementById('bookingName');
            const bPhone = document.getElementById('bookingPhone');

            if (bName && bPhone) {
                bName.value = '';
                bPhone.value = '';
            }

            luxuryBookingForm.style.display = 'none';
            if (bookingSuccess) {
                bookingSuccess.style.display = 'block';
            }
        });
    }

    // Global Key Esc listeners for both modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeBookingModal();
        }
    });


    // 9. Testimonials Slider Auto-Fade Carousel
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const testimonialDots = document.querySelectorAll('.dot-btn');
    let currentSlideIndex = 0;
    let slideTimer;

    const showSlide = (idx) => {
        testimonialSlides.forEach(slide => slide.classList.remove('active'));
        testimonialDots.forEach(dot => dot.classList.remove('active'));

        testimonialSlides[idx].classList.add('active');
        testimonialDots[idx].classList.add('active');
        currentSlideIndex = idx;
    };

    const nextSlide = () => {
        let nextIdx = currentSlideIndex + 1;
        if (nextIdx >= testimonialSlides.length) {
            nextIdx = 0;
        }
        showSlide(nextIdx);
    };

    const startSlideCycle = () => {
        clearInterval(slideTimer);
        slideTimer = setInterval(nextSlide, 6000); // 6 seconds per slide
    };

    testimonialDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const targetIdx = parseInt(dot.getAttribute('data-index'));
            showSlide(targetIdx);
            startSlideCycle();
        });
    });

    if (testimonialSlides.length > 0) {
        startSlideCycle();
    }


    // 10. Performance-friendly Scroll Reveal Observer
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px -12% 0px', // Trigger slightly before element is centered in viewport
        threshold: 0.05
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(el => revealObserver.observe(el));
});
