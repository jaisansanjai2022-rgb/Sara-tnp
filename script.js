// Sample initial notifications
let notifications = [
    {
        id: 1,
        title: "Campus Recruitment Drive - TCS",
        description: "TCS is conducting campus recruitment for 2026 batch. Eligible branches: CSE, IT, ECE.",
        imageUrl: "https://picsum.photos/id/1015/800/400",
        linkUrl: "https://tnp.saranathan.ac.in/tcs-drive",
        date: "2026-05-20"
    },
    {
        id: 2,
        title: "Internship Opportunity at Infosys",
        description: "Summer internship program for pre-final year students.",
        imageUrl: "https://picsum.photos/id/237/800/400",
        linkUrl: "#",
        date: "2026-05-15"
    }
];

// Load notifications from localStorage or use defaults
function loadNotifications() {
    const saved = localStorage.getItem('tnpNotifications');
    if (saved) {
        notifications = JSON.parse(saved);
    }
    renderNotifications();
}

// Save to localStorage
function saveNotifications() {
    localStorage.setItem('tnpNotifications', JSON.stringify(notifications));
}

// Render on public page
function renderNotifications() {
    const container = document.getElementById('notifications');
    if (!container) return;

    container.innerHTML = '';

    notifications.sort((a, b) => new Date(b.date) - new Date(a.date));

    notifications.forEach(notif => {
        const card = document.createElement('div');
        card.className = 'notification-card';

        let imageHTML = '';
        if (notif.imageUrl) {
            imageHTML = `<img src="${notif.imageUrl}" alt="${notif.title}">`;
        }

        let linkHTML = '';
        if (notif.linkUrl && notif.linkUrl !== '#') {
            linkHTML = `<a href="${notif.linkUrl}" target="_blank">View Details / Apply</a>`;
        }

        card.innerHTML = `
            ${imageHTML}
            <div class="notification-content">
                <h3>${notif.title}</h3>
                <p class="date">Posted on: ${new Date(notif.date).toLocaleDateString('en-IN')}</p>
                <p>${notif.description}</p>
                ${linkHTML}
            </div>
        `;
        container.appendChild(card);
    });
}

// Admin functions
function renderAdminNotifications() {
    const container = document.getElementById('adminNotifications');
    if (!container) return;

    container.innerHTML = '';

    notifications.forEach((notif, index) => {
        const card = document.createElement('div');
        card.className = 'notification-card';

        card.innerHTML = `
            <div class="notification-content">
                <h3>${notif.title}</h3>
                <p>${notif.description.substring(0, 120)}...</p>
                <button onclick="deleteNotification(${index})" style="background:#ff4444; margin-top:10px; padding:6px 12px; font-size:0.9rem;">Delete</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function deleteNotification(index) {
    if (confirm('Delete this notification?')) {
        notifications.splice(index, 1);
        saveNotifications();
        renderAdminNotifications();
        renderNotifications();
    }
}

// Form submission
document.addEventListener('DOMContentLoaded', () => {
    loadNotifications();

    // Admin form
    const form = document.getElementById('notificationForm');
    if (form) {
        renderAdminNotifications();

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const newNotif = {
                id: Date.now(),
                title: document.getElementById('title').value,
                description: document.getElementById('description').value,
                imageUrl: document.getElementById('imageUrl').value || '',
                linkUrl: document.getElementById('linkUrl').value || '#',
                date: new Date().toISOString().split('T')[0]
            };

            notifications.unshift(newNotif);
            saveNotifications();
            form.reset();
            renderAdminNotifications();
            renderNotifications();

            alert('Notification posted successfully!');
        });
    }
});

function logout() {
    if (confirm('Logout from admin?')) {
        window.location.href = 'index.html';
    }
}