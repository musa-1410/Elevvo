// --- Mock Data (Simulating a Database) ---
const blogPosts = [
    {
        id: 1,
        title: "The Future of AI in 2026",
        category: "Tech",
        image: "https://source.unsplash.com/random/400x300?technology", 
        excerpt: "Artificial Intelligence is evolving rapidly. Here are the top trends to watch out for this year in the tech world.",
        date: "Oct 24, 2026"
    },
    {
        id: 2,
        title: "Backpacking Through Japan",
        category: "Travel",
        image: "https://source.unsplash.com/random/400x300?japan",
        excerpt: "From the bustling streets of Tokyo to the serene temples of Kyoto, here is my guide to exploring Japan.",
        date: "Oct 22, 2026"
    },
    {
        id: 3,
        title: "Best Street Food in Mexico City",
        category: "Food",
        image: "https://source.unsplash.com/random/400x300?tacos",
        excerpt: "You haven't lived until you've tried these 5 street food stalls in the heart of Mexico City.",
        date: "Oct 20, 2026"
    },
    {
        id: 4,
        title: "Understanding Quantum Computing",
        category: "Tech",
        image: "https://source.unsplash.com/random/400x300?computer",
        excerpt: "Quantum computing is no longer sci-fi. Let's break down the basics of qubits and superposition.",
        date: "Oct 18, 2026"
    },
    {
        id: 5,
        title: "A Weekend in Paris",
        category: "Travel",
        image: "https://source.unsplash.com/random/400x300?paris",
        excerpt: "How to spend 48 perfect hours in the City of Light, including hidden gems and best cafes.",
        date: "Oct 15, 2026"
    },
    {
        id: 6,
        title: "How to Make Authentic Pasta",
        category: "Food",
        image: "https://source.unsplash.com/random/400x300?pasta",
        excerpt: "Ditch the box. Here is a step-by-step guide to making fresh, delicious pasta at home.",
        date: "Oct 12, 2026"
    },
    {
        id: 7,
        title: "Top 10 Gadgets for Digital Nomads",
        category: "Tech",
        image: "https://source.unsplash.com/random/400x300?gadget",
        excerpt: "Working remotely? These gadgets will boost your productivity and make travel easier.",
        date: "Oct 10, 2026"
    },
    {
        id: 8,
        title: "Hiking the Swiss Alps",
        category: "Travel",
        image: "https://source.unsplash.com/random/400x300?mountain",
        excerpt: "Breathtaking views and challenging trails. My experience hiking through Switzerland.",
        date: "Oct 08, 2026"
    },
    {
        id: 9,
        title: "The Ultimate Burger Recipe",
        category: "Food",
        image: "https://source.unsplash.com/random/400x300?burger",
        excerpt: "Juicy, savory, and perfect. This secret sauce recipe changes the burger game entirely.",
        date: "Oct 05, 2026"
    }
];

// --- State Management ---
const ITEMS_PER_PAGE = 6;
let currentPage = 1;
let currentCategory = 'All';
let searchQuery = '';

// --- DOM Elements ---
const postsGrid = document.getElementById('postsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageIndicator = document.getElementById('pageIndicator');

// --- Functions ---

function getFilteredPosts() {
    return blogPosts.filter(post => {
        // 1. Filter by Category
        const matchesCategory = currentCategory === 'All' || post.category === currentCategory;
        // 2. Filter by Search Query (Bonus)
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
        
        return matchesCategory && matchesSearch;
    });
}

function renderPosts() {
    // 1. Get processed data
    const filteredPosts = getFilteredPosts();
    
    // 2. Pagination Logic
    const totalPages = Math.ceil(filteredPosts.length / ITEMS_PER_PAGE);
    
    // Ensure currentPage is valid (e.g., if we filtered down to 1 page but were on page 2)
    if (currentPage > totalPages) currentPage = 1;
    if (currentPage < 1) currentPage = 1;

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

    // 3. Clear Grid
    postsGrid.innerHTML = '';

    // 4. Generate HTML
    if (paginatedPosts.length === 0) {
        postsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666;">No posts found matching your criteria.</p>';
    } else {
        paginatedPosts.forEach(post => {
            const card = document.createElement('article');
            card.className = 'card';
            card.innerHTML = `
                <img src="${post.image}" alt="${post.title}" class="card-img-top">
                <div class="card-body">
                    <span class="card-category">${post.category}</span>
                    <h3 class="card-title">${post.title}</h3>
                    <p class="card-text">${post.excerpt}</p>
                    <div class="card-footer">
                        <span>${post.date}</span>
                        <span>Read More &rarr;</span>
                    </div>
                </div>
            `;
            postsGrid.appendChild(card);
        });
    }

    // 5. Update Pagination Controls
    pageIndicator.innerText = `Page ${totalPages === 0 ? 0 : currentPage} of ${totalPages}`;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage >= totalPages || totalPages === 0;
}

// --- Event Listeners ---

// 1. Category Filtering
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        filterButtons.forEach(b => b.classList.remove('active'));
        // Add active class to clicked
        btn.classList.add('active');
        
        // Update state
        currentCategory = btn.getAttribute('data-category');
        currentPage = 1; // Reset to first page
        renderPosts();
    });
});

// 2. Search Input (Bonus)
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    currentPage = 1; // Reset to first page
    renderPosts();
});

// 3. Pagination
prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        renderPosts();
        // Scroll to top of grid
        document.querySelector('.controls-container').scrollIntoView({ behavior: 'smooth' });
    }
});

nextBtn.addEventListener('click', () => {
    const totalPages = Math.ceil(getFilteredPosts().length / ITEMS_PER_PAGE);
    if (currentPage < totalPages) {
        currentPage++;
        renderPosts();
        document.querySelector('.controls-container').scrollIntoView({ behavior: 'smooth' });
    }
});

// --- Initial Render ---
renderPosts();