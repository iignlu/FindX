// Image Similarity Page JavaScript

let image1Data = null;
let image2Data = null;

// Image preview handlers
document.getElementById('image1Input').addEventListener('change', function (e) {
    handleImageUpload(e, 'preview1', 1);
});

document.getElementById('image2Input').addEventListener('change', function (e) {
    handleImageUpload(e, 'preview2', 2);
});

function handleImageUpload(event, previewId, imageNumber) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        const preview = document.getElementById(previewId);
        preview.innerHTML = `<img src="${e.target.result}" alt="Preview ${imageNumber}">`;

        // Store image data
        if (imageNumber === 1) {
            image1Data = file;
        } else {
            image2Data = file;
        }

        // Enable compare button if both images are uploaded
        checkImagesReady();
    };
    reader.readAsDataURL(file);
}

function checkImagesReady() {
    const compareBtn = document.getElementById('compareBtn');
    if (image1Data && image2Data) {
        compareBtn.disabled = false;
    } else {
        compareBtn.disabled = true;
    }
}

// Compare button handler
document.getElementById('compareBtn').addEventListener('click', async function () {
    if (!image1Data || !image2Data) {
        alert('الرجاء رفع الصورتين أولاً');
        return;
    }

    // Hide results, show loading
    document.getElementById('results').classList.remove('show');
    document.getElementById('loading').classList.add('show');

    try {
        // Create FormData
        const formData = new FormData();
        formData.append('image1', image1Data);
        formData.append('image2', image2Data);

        // Send to backend API
        const response = await fetch('http://localhost:5000/compare', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error('فشل في الاتصال بالخادم');
        }

        const data = await response.json();

        // Hide loading, show results
        document.getElementById('loading').classList.remove('show');
        displayResults(data.similarity_score);

    } catch (error) {
        console.error('Error:', error);
        document.getElementById('loading').classList.remove('show');

        // For demo purposes, show a random score if API is not available
        const demoScore = Math.random() * 100;
        displayResults(demoScore);

        // Show warning
        setTimeout(() => {
            alert('تنبيه: الخادم غير متصل. النتيجة المعروضة هي للتوضيح فقط.');
        }, 500);
    }
});

function displayResults(score) {
    // Round score to 2 decimal places
    score = Math.round(score * 100) / 100;

    // Update score display
    document.getElementById('scoreValue').textContent = score + '%';

    // Update progress bar
    const progressFill = document.getElementById('progressFill');
    setTimeout(() => {
        progressFill.style.width = score + '%';
    }, 100);

    // Display confidence percentage
    const verdict = document.getElementById('verdict');
    verdict.textContent = `Confidence: ${score}%`;

    // Set color based on score
    if (score >= 70) {
        verdict.className = 'match-verdict high';
    } else if (score >= 40) {
        verdict.className = 'match-verdict medium';
    } else {
        verdict.className = 'match-verdict low';
    }

    // Show results
    document.getElementById('results').classList.add('show');
}

// Reset functionality
function resetComparison() {
    image1Data = null;
    image2Data = null;

    document.getElementById('preview1').innerHTML = `
        <div class="placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
            </svg>
            <p>لا توجد صورة</p>
        </div>
    `;

    document.getElementById('preview2').innerHTML = `
        <div class="placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
            </svg>
            <p>لا توجد صورة</p>
        </div>
    `;

    document.getElementById('image1Input').value = '';
    document.getElementById('image2Input').value = '';
    document.getElementById('results').classList.remove('show');
    document.getElementById('compareBtn').disabled = true;
}
