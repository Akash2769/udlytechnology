document.addEventListener('DOMContentLoaded', () => {

    // Email and phone detection patterns
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
    const phoneRegex = /(?:\+?\d[\d\s().-]{7,}\d)/;

    document.querySelectorAll('body *').forEach(element => {

        // Parent elements ko skip karo, sirf actual text-containing
        // elements ko track karo
        if (element.children.length > 0) return;

        const text = element.textContent.trim();

        if (!text) return;

        // Email
        if (
            element.tagName === 'A' &&
            (element.getAttribute('href') || '').toLowerCase().startsWith('mailto:')
        ) {
            element.addEventListener('click', () => {
                trackClick('email');
            });

            return;
        }

        // Phone
        if (
            element.tagName === 'A' &&
            (element.getAttribute('href') || '').toLowerCase().startsWith('tel:')
        ) {
            element.addEventListener('click', () => {
                trackClick('phone');
            });

            return;
        }

        // Normal text containing email
        if (emailRegex.test(text)) {
            element.addEventListener('click', () => {
                trackClick('email');
            });

            return;
        }

        // Normal text containing phone number
        if (phoneRegex.test(text)) {
            element.addEventListener('click', () => {
                trackClick('phone');
            });
        }
    });
});








function trackClick(type) {
    fetch('track.php?type=' + type)
        .then(response => response.json())
        .then(data => {
            if(document.getElementById('email-count')) document.getElementById('email-count').textContent = data.email;
            if(document.getElementById('phone-count')) document.getElementById('phone-count').textContent = data.phone;
        })
        .catch(error => console.error('Tracking error:', error));
}

// Load counts on page load
document.addEventListener('DOMContentLoaded', () => {
    fetch('track.php?type=load')
        .then(response => response.json())
        .then(data => {
            if(document.getElementById('email-count')) document.getElementById('email-count').textContent = data.email;
            if(document.getElementById('phone-count')) document.getElementById('phone-count').textContent = data.phone;
        })
        .catch(error => console.error('Loading counts error:', error));
});