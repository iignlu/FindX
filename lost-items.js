// Toggle info description for option cards
function toggleInfo(event, type) {
    const infoElement = document.getElementById(`info-${type}`);
    const button = event.currentTarget;

    // Toggle the info section
    if (infoElement.classList.contains('show')) {
        infoElement.classList.remove('show');
        button.classList.remove('active');
    } else {
        // Close all other info sections
        document.querySelectorAll('.option-info').forEach(info => {
            info.classList.remove('show');
        });
        document.querySelectorAll('.info-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // Open this info section
        infoElement.classList.add('show');
        button.classList.add('active');
    }
}

// Lost Items Main Page JavaScript


// Floating chat button
const floatingChat = document.querySelector('.floating-chat');
if (floatingChat) {
    floatingChat.addEventListener('click', () => {
        alert('فتح الدردشة');
    });
}

// Smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Add hover effects to option cards
const optionCards = document.querySelectorAll('.option-card');

optionCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-4px)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Statistics animation on scroll
const statNumbers = document.querySelectorAll('.stat-number');

const animateStats = () => {
    statNumbers.forEach(stat => {
        const rect = stat.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;

        if (isVisible && !stat.classList.contains('animated')) {
            stat.classList.add('animated');

            // Simple number animation
            const finalValue = stat.textContent;
            stat.style.opacity = '0';

            setTimeout(() => {
                stat.style.transition = 'opacity 0.5s ease';
                stat.style.opacity = '1';
            }, 100);
        }
    });
};

// Run on scroll
window.addEventListener('scroll', animateStats);

// Run on load
window.addEventListener('load', animateStats);
