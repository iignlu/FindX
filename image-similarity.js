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

    // Any score on screen belongs to the previous pair
    clearOutcome();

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

// Identifies the latest comparison, so a late response for an older pair is ignored
let comparisonId = 0;

function clearOutcome() {
    comparisonId++;
    document.getElementById('results').classList.remove('show');
    document.getElementById('loading').classList.remove('show');
    document.getElementById('errorBox').hidden = true;
    document.getElementById('scoreValue').textContent = '';
}

async function compareImages() {
    if (!image1Data || !image2Data) {
        alert('الرجاء رفع الصورتين أولاً');
        return;
    }

    clearOutcome();
    const currentId = comparisonId;
    const compareBtn = document.getElementById('compareBtn');
    compareBtn.disabled = true;
    document.getElementById('loading').classList.add('show');

    let score = null;
    let rejected = false;

    try {
        const formData = new FormData();
        formData.append('image1', image1Data);
        formData.append('image2', image2Data);

        const response = await fetch('http://localhost:5000/compare', {
            method: 'POST',
            body: formData,
            signal: AbortSignal.timeout(30000)
        });
        const data = await response.json();

        if (response.ok && Number.isFinite(data.similarity_score)) {
            score = data.similarity_score;
        } else {
            // The API itself answered, but could not process these files
            rejected = !response.ok && Boolean(data.error);
        }
    } catch (error) {
        console.error('Error:', error);
    }

    checkImagesReady();
    if (currentId !== comparisonId) return;

    document.getElementById('loading').classList.remove('show');
    if (score !== null) {
        displayResults(score);
    } else {
        displayError(rejected);
    }
}

document.getElementById('compareBtn').addEventListener('click', compareImages);
document.getElementById('retryBtn').addEventListener('click', compareImages);

// Only called with a score returned by the model
function displayResults(score) {
    document.getElementById('scoreValue').textContent = `${score.toFixed(2)}%`;
    document.getElementById('results').classList.add('show');
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function displayError(rejected) {
    document.getElementById('errorTitle').textContent = rejected
        ? 'تعذّرت مقارنة الصورتين'
        : 'خدمة مطابقة الصور غير متاحة حاليًا';
    document.getElementById('errorText').textContent = rejected
        ? 'تأكد من أن الملفين صورتان سليمتان بصيغة JPG أو PNG ثم أعد المحاولة.'
        : 'لم نتمكن من حساب درجة التشابه. تأكد من تشغيل الخادم ثم أعد المحاولة.';
    document.getElementById('errorBox').hidden = false;
    document.getElementById('errorBox').scrollIntoView({ behavior: 'smooth', block: 'center' });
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
    clearOutcome();
    document.getElementById('compareBtn').disabled = true;
}
