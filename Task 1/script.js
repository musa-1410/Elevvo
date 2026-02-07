// Select elements
const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleBtn');
const mobileBtn = document.getElementById('mobileBtn');
const mainContent = document.querySelector('.main-content');

// Function to handle Desktop Toggle (Collapse/Expand)
toggleBtn.addEventListener('click', () => {
    // Toggle the 'close' class on the sidebar
    sidebar.classList.toggle('close');
});

// Function to handle Mobile Toggle (Slide In/Out)
mobileBtn.addEventListener('click', () => {
    sidebar.classList.toggle('mobile-active');
});

// Optional: Close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        // If sidebar is open AND click is NOT on sidebar AND click is NOT on the mobile button
        if (sidebar.classList.contains('mobile-active') && 
            !sidebar.contains(e.target) && 
            !mobileBtn.contains(e.target)) {
            
            sidebar.classList.remove('mobile-active');
        }
    }
});