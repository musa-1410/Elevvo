document.addEventListener("DOMContentLoaded", () => {
    
    // Select all elements with the 'hidden' class
    const observerOptions = {
        root: null, // Use the viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // If the element is in the view
            if (entry.isIntersecting) {
                // Add the 'show' class which resets opacity and transform
                entry.target.classList.add('show');
                
                // Stop observing this element (so it doesn't animate again)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Attach the observer to all sections
    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));

    // Optional: Simple Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.querySelector('.nav-links');

    if(mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            // In a real app, you'd toggle a class to show the menu
            // For this single page demo, we'll just alert or log
            // To make it functional, you would add a 'active' class to .nav-links in CSS
            alert("Mobile menu clicked! (Add a .active class in CSS to show links)");
        });
    }
});