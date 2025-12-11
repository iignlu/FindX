// Category filter functionality
document.addEventListener('DOMContentLoaded', function () {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const reportCards = document.querySelectorAll('.public-report-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Get selected category
            const category = this.getAttribute('data-category');

            // Filter reports
            reportCards.forEach(card => {
                if (category === 'all') {
                    card.style.display = 'block';
                } else {
                    if (card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });

    // Sort dropdown functionality
    const sortBtn = document.getElementById('sortBtn');
    const sortOptions = document.getElementById('sortOptions');
    const sortLabel = document.getElementById('sortLabel');
    const sortOptionButtons = document.querySelectorAll('.sort-option');

    // Toggle dropdown
    sortBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        sortOptions.classList.toggle('show');
        sortBtn.classList.toggle('active');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function (e) {
        if (!sortOptions.contains(e.target) && e.target !== sortBtn) {
            sortOptions.classList.remove('show');
            sortBtn.classList.remove('active');
        }
    });

    // Handle sort option selection
    sortOptionButtons.forEach(option => {
        option.addEventListener('click', function (e) {
            e.stopPropagation();

            // Remove active class from all options
            sortOptionButtons.forEach(opt => opt.classList.remove('active'));

            // Add active class to selected option
            this.classList.add('active');

            // Update label
            sortLabel.textContent = this.textContent;

            // Close dropdown
            sortOptions.classList.remove('show');
            sortBtn.classList.remove('active');

            // Get sort type
            const sortType = this.getAttribute('data-sort');

            // Log sort type (since it's just UI, no actual sorting)
            console.log('Sorting by:', sortType);

            // You can add visual feedback here
            // For example, show a toast message
            showSortFeedback(sortType);
        });
    });

    // Function to show sort feedback (optional)
    function showSortFeedback(sortType) {
        const messages = {
            'newest': 'تم الترتيب حسب الأحدث',
            'closest': 'تم الترتيب حسب الأقرب',
            'city': 'تم الترتيب حسب المدينة'
        };

        console.log(messages[sortType] || 'تم تغيير الترتيب');
    }
});
