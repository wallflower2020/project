/**
 * Gallery Application
 * Features:
 * - Masonry layout
 * - Tag filtering
 * - Lazy loading with Intersection Observer
 * - Light/dark mode toggle
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const gallery = document.getElementById('gallery');
  const loading = document.getElementById('loading');
  const tagButtons = document.querySelectorAll('.tag-btn');
  const themeToggle = document.getElementById('theme-toggle');
  const header = document.getElementById('header');
  
  // State
  let currentFilter = 'all';
  let observer;
  let darkMode = false;

  // Initialize the gallery
  initGallery();

  // Event Listeners
  tagButtons.forEach(button => {
    button.addEventListener('click', () => {
      const tag = button.getAttribute('data-tag');
      filterGallery(tag);
      
      // Update active button
      tagButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
    });
  });

  // Theme toggle
  themeToggle.addEventListener('click', toggleTheme);

  // Scroll event for header
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.classList.add('shadow-md');
      header.classList.remove('shadow-sm');
    } else {
      header.classList.remove('shadow-md');
      header.classList.add('shadow-sm');
    }
  });

  /**
   * Initialize the gallery with all images
   */
  function initGallery() {
    // Clear the gallery
    gallery.innerHTML = '';
    
    // Setup Intersection Observer for lazy loading
    setupObserver();
    
    // Render the gallery items
    renderGalleryItems(galleryData);
    
    // Hide loading indicator
    loading.style.display = 'none';
  }

  /**
   * Setup Intersection Observer for lazy loading
   */
  function setupObserver() {
    // Disconnect previous observer if exists
    if (observer) {
      observer.disconnect();
    }
    
    // Create new IntersectionObserver
    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          const src = img.getAttribute('data-src');
          
          if (src) {
            img.src = src;
            img.removeAttribute('data-src');
            
            // When image is loaded, remove placeholder and fade in the image
            img.onload = () => {
              const placeholder = img.previousElementSibling;
              if (placeholder && placeholder.classList.contains('image-placeholder')) {
                placeholder.style.opacity = '0';
                setTimeout(() => {
                  placeholder.remove();
                }, 300);
              }
              img.classList.add('fade-in');
            };
            
            // Stop observing this image
            observer.unobserve(img);
          }
        }
      });
    }, {
      rootMargin: '200px 0px', // Start loading images before they enter the viewport
      threshold: 0.01
    });
  }

  /**
   * Render gallery items
   * @param {Array} items - Array of gallery items to render
   */
  function renderGalleryItems(items) {
    // Create a document fragment for better performance
    const fragment = document.createDocumentFragment();
    
    items.forEach(item => {
      const card = createGalleryCard(item);
      fragment.appendChild(card);
    });
    
    // Append all cards at once
    gallery.appendChild(fragment);
    
    // Start observing images for lazy loading
    document.querySelectorAll('.gallery-img').forEach(img => {
      observer.observe(img);
    });
  }

  /**
   * Create a gallery card element
   * @param {Object} item - Gallery item data
   * @returns {HTMLElement} - Card element
   */
  function createGalleryCard(item) {
    const card = document.createElement('div');
    card.className = 'gallery-card';
    card.setAttribute('data-tags', item.tags.join(','));
    
    // Calculate aspect ratio for placeholder
    const paddingBottom = (1 / item.aspectRatio) * 100;
    
    card.innerHTML = `
      <div class="image-container" style="padding-bottom: ${paddingBottom}%;">
        <div class="image-placeholder"></div>
        <img 
          class="gallery-img" 
          data-src="${item.imageUrl}" 
          alt="${item.title}"
          loading="lazy"
        >
      </div>
      <div class="card-footer">
        <div class="flex flex-wrap">
          ${item.tags.map(tag => `<span class="image-tag">${tag}</span>`).join('')}
        </div>
        <div class="author-info">
          <img class="author-avatar" src="${item.author.avatar}" alt="${item.author.name}">
          <span class="text-sm text-gray-700 dark:text-gray-300">${item.author.name}</span>
          <div class="likes-container">
            <svg class="heart-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            <span class="text-sm">${item.likes}</span>
          </div>
        </div>
      </div>
    `;
    
    return card;
  }

  /**
   * Filter gallery by tag
   * @param {string} tag - Tag to filter by
   */
  function filterGallery(tag) {
    currentFilter = tag;
    
    // Show loading indicator
    loading.style.display = 'flex';
    
    // Filter items based on tag
    let filteredItems = galleryData;
    
    if (tag !== 'all') {
      filteredItems = galleryData.filter(item => {
        return item.tags.includes(tag);
      });
    }
    
    // Clear gallery and render filtered items
    gallery.innerHTML = '';
    
    // Small timeout to allow for animation
    setTimeout(() => {
      renderGalleryItems(filteredItems);
      loading.style.display = 'none';
    }, 300);
  }

  /**
   * Toggle between light and dark mode
   */
  function toggleTheme() {
    darkMode = !darkMode;
    
    if (darkMode) {
      document.body.classList.add('dark-mode');
      themeToggle.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-yellow-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      `;
    } else {
      document.body.classList.remove('dark-mode');
      themeToggle.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      `;
    }
  }
});