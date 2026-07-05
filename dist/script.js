// ================= FAQ ACCORDION =================

document.addEventListener('DOMContentLoaded', function() {

    console.log('JavaScript loaded successfully!');

    // ================= FAQ ACCORDION =================

    const faqButtons = document.querySelectorAll('.faq-btn');

    faqButtons.forEach(button => {

        button.addEventListener('click', function() {

            const content = this.nextElementSibling;
            const icon = this.querySelector('.faq-icon i');

            // Close other open FAQs
            faqButtons.forEach(otherButton => {
                if (otherButton !== this) {
                    const otherContent = otherButton.nextElementSibling;
                    const otherIcon = otherButton.querySelector('.faq-icon i');

                    otherContent.style.maxHeight = '0px';
                    if (otherIcon) {
                        otherIcon.classList.remove('fa-chevron-up');
                        otherIcon.classList.add('fa-chevron-down');
                    }
                }
            });

            // Toggle current FAQ
            const isOpen = content.style.maxHeight !== '0px' && content.style.maxHeight !== '';

            if (isOpen) {
                // Close
                content.style.maxHeight = '0px';
                if (icon) {
                    icon.classList.remove('fa-chevron-up');
                    icon.classList.add('fa-chevron-down');
                }
            } else {
                // Open
                content.style.maxHeight = content.scrollHeight + 'px';
                if (icon) {
                    icon.classList.remove('fa-chevron-down');
                    icon.classList.add('fa-chevron-up');
                }
            }

        });

    });

    // ================= GALLERY FILTER =================

    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    console.log('Found ' + filterButtons.length + ' filter buttons');
    console.log('Found ' + galleryItems.length + ' gallery items');

    // Add CSS animation for smooth filtering
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            0% {
                opacity: 0;
                transform: scale(0.9);
            }
            100% {
                opacity: 1;
                transform: scale(1);
            }
        }
        .gallery-item {
            animation: fadeIn 0.5s ease-in-out;
        }
    `;
    document.head.appendChild(style);

    filterButtons.forEach(button => {

        button.addEventListener('click', function() {

            console.log('Filter button clicked: ' + this.getAttribute('data-filter'));

            // Remove active class from all buttons
            filterButtons.forEach(btn => {
                btn.classList.remove('bg-yellow-400', 'text-black');
                btn.classList.add('border', 'border-white/20', 'text-white');
            });

            // Add active class to clicked button
            this.classList.add('bg-yellow-400', 'text-black');
            this.classList.remove('border', 'border-white/20', 'text-white');

            // Get filter value
            const filterValue = this.getAttribute('data-filter');

            // Filter gallery items
            galleryItems.forEach(item => {

                const category = item.getAttribute('data-category');
                console.log('Item category: ' + category + ', Filter: ' + filterValue);

                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    // Re-trigger animation
                    item.style.animation = 'none';
                    setTimeout(() => {
                        item.style.animation = 'fadeIn 0.5s ease-in-out';
                    }, 10);
                } else {
                    item.style.display = 'none';
                }

            });

        });

    });

    // ================= CAR DETAILS MODAL =================

    // Make functions globally accessible
    window.openModal = function(name, type, price, hp, speed, accel, image, description) {
        console.log('Opening modal for: ' + name);
        
        // Get the modal
        const modal = document.getElementById('carModal');
        
        if (!modal) {
            console.error('Modal element not found!');
            return;
        }
        
        // Fill in the data
        const modalImage = document.getElementById('modalImage');
        const modalName = document.getElementById('modalName');
        const modalType = document.getElementById('modalType');
        const modalPrice = document.getElementById('modalPrice');
        const modalHp = document.getElementById('modalHp');
        const modalSpeed = document.getElementById('modalSpeed');
        const modalAccel = document.getElementById('modalAccel');
        const modalDescription = document.getElementById('modalDescription');
        
        if (modalImage) modalImage.src = image;
        if (modalName) modalName.textContent = name;
        if (modalType) modalType.textContent = type;
        if (modalPrice) modalPrice.textContent = price;
        if (modalHp) modalHp.textContent = hp;
        if (modalSpeed) modalSpeed.textContent = speed;
        if (modalAccel) modalAccel.textContent = accel;
        
        // Set description with default if not provided
        if (modalDescription) {
            if (description) {
                modalDescription.textContent = description;
            } else {
                modalDescription.textContent = 
                    'Experience the pinnacle of automotive engineering with the ' + name + '. Featuring a powerful engine, cutting-edge technology, and handcrafted luxury that sets new standards.';
            }
        }
        
        // Show the modal
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    };

    window.closeModal = function() {
        const modal = document.getElementById('carModal');
        if (modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    };

    // Close modal when clicking outside
    const modal = document.getElementById('carModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                window.closeModal();
            }
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            window.closeModal();
        }
    });

    console.log('Modal functions initialized!');

});

// ================= GALLERY MODAL =================

window.openGalleryModal = function() {
    console.log('Opening gallery modal');
    const modal = document.getElementById('galleryModal');
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
};

window.closeGalleryModal = function() {
    console.log('Closing gallery modal');
    const modal = document.getElementById('galleryModal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
};

// Close gallery modal when clicking outside
const galleryModal = document.getElementById('galleryModal');
if (galleryModal) {
    galleryModal.addEventListener('click', function(e) {
        if (e.target === this) {
            window.closeGalleryModal();
        }
    });
}

// Close gallery modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        window.closeGalleryModal();
    }
});


// ================= VIDEO MODAL - FIXED =================

// Immediately hide video modal and pause video when page loads
(function() {
    // This runs immediately when the script loads
    const modal = document.getElementById('videoModal');
    const video = document.getElementById('videoPlayer');
    
    if (modal) {
        modal.style.display = 'none !important';
        modal.classList.add('hidden');
    }
    
    if (video) {
        video.pause();
        video.currentTime = 0;
        // Remove any source to prevent auto-loading
        video.removeAttribute('src');
        // Re-add source only when needed
    }
})();

window.openVideo = function() {
    console.log('Opening video modal - User clicked');
    const modal = document.getElementById('videoModal');
    const video = document.getElementById('videoPlayer');
    
    if (!modal) {
        console.error('Video modal element not found!');
        return;
    }
    
    // Check if modal is already open
    if (!modal.classList.contains('hidden')) {
        console.log('Modal already open');
        return;
    }
    
    // Show modal
    modal.style.display = 'flex';
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    if (video) {
        // Re-add the source if it was removed
        if (!video.querySelector('source')) {
            const source = document.createElement('source');
            source.src = '../images/Video.mp4';
            source.type = 'video/mp4';
            video.appendChild(source);
        }
        
        // Reset and play
        video.currentTime = 0;
        video.load();
        
        // Play after a short delay
        setTimeout(() => {
            video.play().then(() => {
                console.log('Video playing successfully');
            }).catch(function(error) {
                console.log('Playback error:', error);
                // Try again with user interaction
                video.play().catch(e => console.log('Still cannot play:', e));
            });
        }, 200);
    }
};

window.closeVideo = function() {
    console.log('Closing video modal');
    const modal = document.getElementById('videoModal');
    const video = document.getElementById('videoPlayer');
    
    if (modal) {
        modal.style.display = 'none';
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
    
    if (video) {
        video.pause();
        video.currentTime = 0;
    }
};

// Close video modal when clicking outside
document.addEventListener('DOMContentLoaded', function() {
    const videoModal = document.getElementById('videoModal');
    if (videoModal) {
        videoModal.addEventListener('click', function(e) {
            if (e.target === this) {
                window.closeVideo();
            }
        });
    }
    
    // Force hide modal on page load
    const modal = document.getElementById('videoModal');
    if (modal) {
        modal.style.display = 'none';
        modal.classList.add('hidden');
    }
    
    // Ensure video is paused
    const video = document.getElementById('videoPlayer');
    if (video) {
        video.pause();
        video.currentTime = 0;
    }
});

// Close video modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        if (window.closeVideo) {
            window.closeVideo();
        }
    }
});

// Prevent video from playing when page reloads or changes
window.addEventListener('beforeunload', function() {
    const video = document.getElementById('videoPlayer');
    if (video) {
        video.pause();
        video.currentTime = 0;
    }
});

// Prevent video from playing on page visibility change (tab switching)
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        const video = document.getElementById('videoPlayer');
        if (video) {
            video.pause();
        }
    }
});


// ================= ANIMATED COUNTERS =================

document.addEventListener('DOMContentLoaded', function() {

    // ================= HERO STATS COUNTERS =================

    function animateHeroCounters() {
        const counters = [
            { element: document.querySelector('.counter-hp'), target: 510, suffix: '' },
            { element: document.querySelector('.counter-speed'), target: 320, suffix: '' },
            { element: document.querySelector('.counter-accel'), target: 3.2, suffix: 's' }
        ];

        // Check if any counters exist on the page
        const hasCounters = counters.some(c => c.element !== null);
        if (!hasCounters) {
            console.log('No hero counters found on this page');
            return;
        }

        console.log('Hero counters found, setting up observer');

        // Set initial values
        counters.forEach(counter => {
            if (counter.element) {
                counter.element.textContent = '0' + counter.suffix;
            }
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    console.log('Hero counters are now visible, starting animation');
                    counters.forEach(counter => {
                        if (counter.element) {
                            animateCounter(counter.element, counter.target, counter.suffix);
                        }
                    });
                    // Unobserve after starting
                    counters.forEach(counter => {
                        if (counter.element) {
                            observer.unobserve(counter.element);
                        }
                    });
                }
            });
        }, { threshold: 0.3 });

        counters.forEach(counter => {
            if (counter.element) {
                observer.observe(counter.element);
            }
        });
    }

    // ================= WHY CHOOSE US STATS COUNTERS =================

    function animateStatsCounters() {
        const stats = [
            { element: document.querySelector('.counter-models'), target: 50, suffix: '+' },
            { element: document.querySelector('.counter-customers'), target: 12, suffix: 'K+' },
            { element: document.querySelector('.counter-awards'), target: 25, suffix: '+' },
            { element: document.querySelector('.counter-satisfaction'), target: 99, suffix: '%' }
        ];

        const hasStats = stats.some(s => s.element !== null);
        if (!hasStats) {
            console.log('No stats counters found on this page');
            return;
        }

        console.log('Stats counters found, setting up observer');

        // Set initial values
        stats.forEach(stat => {
            if (stat.element) {
                stat.element.textContent = '0' + stat.suffix;
            }
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    console.log('Stats counters are now visible, starting animation');
                    stats.forEach(stat => {
                        if (stat.element) {
                            animateCounter(stat.element, stat.target, stat.suffix);
                        }
                    });
                    stats.forEach(stat => {
                        if (stat.element) {
                            observer.unobserve(stat.element);
                        }
                    });
                }
            });
        }, { threshold: 0.3 });

        stats.forEach(stat => {
            if (stat.element) {
                observer.observe(stat.element);
            }
        });
    }

    // ================= COUNTER ANIMATION FUNCTION =================

    function animateCounter(element, target, suffix) {
        const duration = 2000; // 2 seconds
        const startTime = performance.now();
        const isFloat = target % 1 !== 0;

        console.log('Animating counter to:', target + suffix);

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = easeOutQuart * target;

            if (isFloat) {
                element.textContent = currentValue.toFixed(1) + suffix;
            } else {
                element.textContent = Math.floor(currentValue) + suffix;
            }

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                // Final value
                if (isFloat) {
                    element.textContent = target.toFixed(1) + suffix;
                } else {
                    element.textContent = target + suffix;
                }
                console.log('Counter finished:', target + suffix);
            }
        }

        requestAnimationFrame(updateCounter);
    }

    // Run both counter animations
    animateHeroCounters();
    animateStatsCounters();

});


// ================= TESTIMONIALS ANIMATION =================

document.addEventListener('DOMContentLoaded', function() {
    
    const testimonialItems = document.querySelectorAll('.testimonial-item');
    
    if (testimonialItems.length > 0) {
        
        // Create observer for the section
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add visible class to each item with stagger
                    testimonialItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('opacity-100', 'translate-y-0');
                            item.classList.remove('opacity-0');
                        }, index * 200);
                    });
                    
                    // Unobserve after animation starts
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        // Observe the grid container
        const grid = document.getElementById('testimonialGrid');
        if (grid) {
            observer.observe(grid);
        }
    }
    
});