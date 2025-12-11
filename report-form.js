// Form submission handler for both Report Lost and Report Found pages

// Get the form element
const reportForm = document.getElementById('reportLostForm') || document.getElementById('reportFoundForm');

if (reportForm) {
    reportForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(reportForm);

        // Here you would typically send the data to a server
        console.log('Form submitted:', Object.fromEntries(formData));

        // Check if this is a "found" report or "lost" report
        if (reportForm.id === 'reportFoundForm') {
            // Redirect to matching page for found items
            window.location.href = 'matching.html';
        } else {
            // Redirect to success page for lost items
            window.location.href = 'success.html';
        }
    });
}

// File upload preview
const fileInput = document.getElementById('photos');
const fileUpload = document.querySelector('.file-upload');

if (fileInput && fileUpload) {
    fileInput.addEventListener('change', (e) => {
        const files = e.target.files;

        if (files.length > 0) {
            const fileUploadContent = fileUpload.querySelector('.file-upload-content');

            // Update the upload area to show selected files
            let fileNames = Array.from(files).map(file => file.name).join(', ');
            if (fileNames.length > 50) {
                fileNames = fileNames.substring(0, 50) + '...';
            }

            fileUploadContent.innerHTML = `
                <div class="file-upload-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>
                <p style="margin: 0; font-size: 14px; color: var(--accent-green);">تم اختيار ${files.length} صورة</p>
                <p style="margin: 4px 0 0; font-size: 12px; color: var(--text-secondary);">${fileNames}</p>
            `;

            fileUpload.style.borderColor = 'var(--accent-green)';
        }
    });
}

// Set max date to today for date inputs
const dateInputs = document.querySelectorAll('input[type="date"]');
const today = new Date().toISOString().split('T')[0];

dateInputs.forEach(input => {
    input.setAttribute('max', today);
});

// Phone number validation (Saudi format)
const phoneInput = document.getElementById('contactPhone');

if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        // Remove any non-digit characters
        let value = e.target.value.replace(/\D/g, '');

        // Limit to 10 digits
        if (value.length > 10) {
            value = value.substring(0, 10);
        }

        e.target.value = value;
    });

    phoneInput.addEventListener('blur', (e) => {
        const value = e.target.value;

        // Validate Saudi phone number format (05XXXXXXXX)
        if (value && !value.match(/^05\d{8}$/)) {
            e.target.setCustomValidity('يرجى إدخال رقم جوال سعودي صحيح (05XXXXXXXX)');
            e.target.reportValidity();
        } else {
            e.target.setCustomValidity('');
        }
    });
}

// Floating chat button
const floatingChat = document.querySelector('.floating-chat');
if (floatingChat) {
    floatingChat.addEventListener('click', () => {
        alert('فتح الدردشة');
    });
}

// Form validation feedback
const requiredInputs = document.querySelectorAll('input[required], select[required], textarea[required]');

requiredInputs.forEach(input => {
    input.addEventListener('invalid', (e) => {
        e.preventDefault();

        if (input.validity.valueMissing) {
            input.setCustomValidity('هذا الحقل مطلوب');
        }

        input.reportValidity();
    });

    input.addEventListener('input', () => {
        input.setCustomValidity('');
    });
});
