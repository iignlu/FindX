// Load matched item info
const matchedItem = JSON.parse(sessionStorage.getItem('matchedItem') || '{}');

if (matchedItem.title) {
    document.getElementById('chatTitle').textContent = `محادثة حول: ${matchedItem.title}`;
}

// Chat functionality
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const messagesContainer = document.getElementById('messagesContainer');

// Function to add a message
function addMessage(text, isSent = true) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isSent ? 'sent' : 'received'}`;

    const now = new Date();
    const timeString = now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

    messageDiv.innerHTML = `
        <div class="message-bubble">
            <p>${text}</p>
            <span class="message-time">${timeString}</span>
        </div>
    `;

    messagesContainer.appendChild(messageDiv);

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Send message on button click
sendBtn.addEventListener('click', () => {
    const text = messageInput.value.trim();

    if (text) {
        addMessage(text, true);
        messageInput.value = '';

        // Simulate a response after a delay
        setTimeout(() => {
            const responses = [
                'شكراً لك!',
                'متى يمكننا الالتقاء؟',
                'هل العنصر في حالة جيدة؟',
                'أنا ممتن جداً لمساعدتك',
                'هل يمكنك إرسال صورة؟'
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addMessage(randomResponse, false);
        }, 1000 + Math.random() * 2000);
    }
});

// Send message on Enter key
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendBtn.click();
    }
});

// Auto-hide confidentiality notice after 5 seconds
setTimeout(() => {
    const notice = document.querySelector('.confidentiality-notice');
    if (notice) {
        notice.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        notice.style.opacity = '0';
        notice.style.transform = 'translateY(-10px)';
        setTimeout(() => {
            notice.style.display = 'none';
        }, 500);
    }
}, 5000);
