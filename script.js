// Service card click handler
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('click', () => {
        const serviceName = card.getAttribute('data-title');
        const pageLink = card.getAttribute('data-page');

        // If this is the special lost items service, navigate to its page
        if (pageLink === 'lost-items') {
            window.location.href = 'lost-items.html';
        } else {
            // Show alert for other services
            alert(serviceName);
        }
    });
});

// Bottom navigation handler
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
    item.addEventListener('click', () => {
        // Remove active class from all items
        navItems.forEach(nav => nav.classList.remove('active'));

        // Add active class to clicked item
        item.classList.add('active');

        // Get the page name
        const pageName = item.getAttribute('data-page');

        // You can add page navigation logic here if needed
        console.log(`Navigated to: ${pageName}`);
    });
});

// Search functionality
const searchInput = document.getElementById('searchInput');
const servicesGrid = document.getElementById('servicesGrid');

searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.trim().toLowerCase();

    serviceCards.forEach(card => {
        const cardTitle = card.getAttribute('data-title').toLowerCase();

        if (cardTitle.includes(searchTerm)) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });

    // If search is empty, show all cards
    if (searchTerm === '') {
        serviceCards.forEach(card => {
            card.classList.remove('hidden');
        });
    }
});

// Floating chat button handler
const floatingChat = document.querySelector('.floating-chat');
floatingChat.addEventListener('click', () => {
    alert('فتح الدردشة');
});

// Icon buttons handlers
const iconButtons = document.querySelectorAll('.icon-btn');
iconButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const label = btn.getAttribute('aria-label');
        console.log(`Clicked: ${label}`);
    });
});

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Prevent default form submission if search is used as form
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        searchInput.blur();
    }
});
