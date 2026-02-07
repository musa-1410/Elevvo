// Select the toggle button and the body element
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// 1. Check Local Storage on Load
// If the user previously selected 'dark', apply it immediately
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
}

// 2. Add Event Listener to Toggle Button
themeToggle.addEventListener('click', () => {
    // Toggle the 'dark-mode' class on the body
    body.classList.toggle('dark-mode');

    // 3. Save Preference to Local Storage
    // If body has 'dark-mode' class, save 'dark', else save 'light'
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});