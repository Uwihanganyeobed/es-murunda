// Navigation
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Image galleries
const galleries = {
    history: {
        folder: 'assets/school-starting',
        images: [
            '1.jpg', '2.jpg', '3.jpg', '4.jpg', '5 (2).jpg',
            '6.jpg', '7.jpg', '8.jpg', '9.jpg', '10.jpg',
            '11.jpg', '12.jpg', '13.jpg', '14.jpg', '15.jpg',
            '16.jpg', '17.jpg', '18.jpg', '19.jpg'
        ]
    },
    science: {
        folder: 'assets/SCIENCE ANP LAB',
        images: [
            'WhatsApp Image 2025-12-08 at 00.28.24_dccc18da.jpg',
            'WhatsApp Image 2025-12-08 at 00.28.26_7c7618e0.jpg',
            'WhatsApp Image 2025-12-08 at 00.28.33_f35b9fe6.jpg',
            'WhatsApp Image 2025-12-08 at 00.28.48_530cf4ce.jpg'
        ]
    },
    newlook: {
        folder: 'assets/new-look',
        subfolder: 'assets/new-look/uko ishuri rigaragara',
        images: [
            'WhatsApp Image 2025-12-08 at 00.26.30_5db59c36.jpg',
            'WhatsApp Image 2025-12-08 at 00.26.31_d8f483dd.jpg',
            'WhatsApp Image 2025-12-08 at 00.28.11_0adb2858.jpg',
            'WhatsApp Image 2025-12-08 at 00.28.11_12561341.jpg',
            'WhatsApp Image 2025-12-08 at 00.28.12_6bcee474.jpg',
            'WhatsApp Image 2025-12-08 at 00.28.12_7ea54ad3.jpg',
            'WhatsApp Image 2025-12-08 at 00.28.13_9894f26c.jpg',
            'WhatsApp Image 2025-12-08 at 00.28.18_c060a051.jpg',
            'WhatsApp Image 2025-12-09 at 05.33.09_5c9d1d14.jpg',
            'WhatsApp Image 2025-12-09 at 05.33.09_c2f84f96.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.00_77f7ebe4.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.00_c42992fd.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.00_f54ea7c7.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.01_5f390181.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.01_c5c24725.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.01_dfaa2f5f.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.02_24d03511.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.02_830cd385.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.03_1ce401c8.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.03_39e493e9.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.04_8576727c.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.04_bdbcb5c5.jpg',
            'WhatsApp Image 2025-12-09 at 07.20.57_3d2bd570.jpg',
            'WhatsApp Image 2025-12-09 at 07.21.45_27bcdf15.jpg',
            'WhatsApp Image 2025-12-09 at 07.39.32_eb00c682.jpg',
            'WhatsApp Image 2025-12-09 at 07.39.41_b30f176c.jpg',
            'WhatsApp Image 2025-12-09 at 07.46.52_f5fa5468.jpg',
            'WhatsApp Image 2025-12-09 at 07.46.53_22e1cf70.jpg',
            'WhatsApp Image 2025-12-09 at 07.46.53_f5f9ccf3.jpg',
            'WhatsApp Image 2025-12-09 at 07.46.54_9237143d.jpg'
        ],
        subfolderImages: [
            'WhatsApp Image 2025-12-08 at 00.26.30_5db59c36.jpg',
            'WhatsApp Image 2025-12-08 at 00.26.31_d8f483dd.jpg',
            'WhatsApp Image 2025-12-08 at 00.28.11_0adb2858.jpg',
            'WhatsApp Image 2025-12-08 at 00.28.11_12561341.jpg',
            'WhatsApp Image 2025-12-08 at 00.28.12_6bcee474.jpg',
            'WhatsApp Image 2025-12-08 at 00.28.12_7ea54ad3.jpg',
            'WhatsApp Image 2025-12-08 at 00.28.13_9894f26c.jpg',
            'WhatsApp Image 2025-12-08 at 00.28.18_c060a051.jpg',
            'WhatsApp Image 2025-12-09 at 05.33.09_5c9d1d14.jpg',
            'WhatsApp Image 2025-12-09 at 05.33.09_c2f84f96.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.00_77f7ebe4.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.00_c42992fd.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.00_f54ea7c7.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.01_5f390181.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.01_c5c24725.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.01_dfaa2f5f.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.02_24d03511.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.02_830cd385.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.03_1ce401c8.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.03_39e493e9.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.04_8576727c.jpg',
            'WhatsApp Image 2025-12-09 at 07.17.04_bdbcb5c5.jpg',
            'WhatsApp Image 2025-12-09 at 07.20.57_3d2bd570.jpg',
            'WhatsApp Image 2025-12-09 at 07.21.45_27bcdf15.jpg',
            'WhatsApp Image 2025-12-09 at 07.39.32_eb00c682.jpg',
            'WhatsApp Image 2025-12-09 at 07.39.41_b30f176c.jpg',
            'WhatsApp Image 2025-12-09 at 07.46.52_f5fa5468.jpg',
            'WhatsApp Image 2025-12-09 at 07.46.53_22e1cf70.jpg',
            'WhatsApp Image 2025-12-09 at 07.46.53_f5f9ccf3.jpg',
            'WhatsApp Image 2025-12-09 at 07.46.54_9237143d.jpg'
        ]
    }
};

// Get all images for a gallery (including subfolder if exists)
function getAllImages(galleryId) {
    const gallery = galleries[galleryId];
    if (!gallery) return [];
    
    let allImages = [];
    
    // Add main folder images with path info
    gallery.images.forEach(image => {
        allImages.push({
            path: `${gallery.folder}/${image}`,
            folder: gallery.folder,
            image: image
        });
    });
    
    // Add subfolder images if they exist
    if (gallery.subfolder && gallery.subfolderImages) {
        gallery.subfolderImages.forEach(image => {
            allImages.push({
                path: `${gallery.subfolder}/${image}`,
                folder: gallery.subfolder,
                image: image
            });
        });
    }
    
    return allImages;
}

// Load gallery images
function loadGallery(galleryId) {
    const gallery = galleries[galleryId];
    const galleryElement = document.getElementById(`${galleryId}Gallery`);
    
    if (!gallery || !galleryElement) return;
    
    const allImages = getAllImages(galleryId);
    
    // Show first 6-8 images in preview
    const previewCount = galleryId === 'science' ? 4 : 8;
    const previewImages = allImages.slice(0, previewCount);
    
    galleryElement.innerHTML = '';
    
    previewImages.forEach((imageData, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.onclick = () => openGallery(galleryId, index);
        
        const img = document.createElement('img');
        img.src = imageData.path;
        img.alt = `Gallery image ${index + 1}`;
        img.loading = 'lazy';
        
        // Handle image errors
        img.onerror = function() {
            this.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23ddd" width="200" height="200"/%3E%3Ctext fill="%23999" font-family="sans-serif" font-size="14" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EImage%3C/text%3E%3C/svg%3E';
        };
        
        galleryItem.appendChild(img);
        galleryElement.appendChild(galleryItem);
    });
}

// Update folder counts dynamically
function updateFolderCounts() {
    const historyCount = getAllImages('history').length;
    const scienceCount = getAllImages('science').length;
    const newlookCount = getAllImages('newlook').length;
    
    const historyCountEl = document.querySelector('#historyGallery').closest('.gallery-folder').querySelector('.folder-count');
    const scienceCountEl = document.querySelector('#scienceGallery').closest('.gallery-folder').querySelector('.folder-count');
    const newlookCountEl = document.querySelector('#newlookGallery').closest('.gallery-folder').querySelector('.folder-count');
    
    if (historyCountEl) historyCountEl.textContent = `${historyCount} Photos`;
    if (scienceCountEl) scienceCountEl.textContent = `${scienceCount} Photos`;
    if (newlookCountEl) newlookCountEl.textContent = `${newlookCount} Photos`;
}

// Initialize galleries
loadGallery('history');
loadGallery('science');
loadGallery('newlook');
updateFolderCounts();

// Lightbox functionality
let currentGallery = null;
let currentImageIndex = 0;

function openGallery(galleryId, imageIndex = 0) {
    currentGallery = galleryId;
    currentImageIndex = imageIndex;
    
    const allImages = getAllImages(galleryId);
    if (allImages.length === 0) return;
    
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const currentImgSpan = document.getElementById('current-img');
    const totalImgsSpan = document.getElementById('total-imgs');
    
    totalImgsSpan.textContent = allImages.length;
    updateLightboxImage();
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightboxImage() {
    if (!currentGallery) return;
    
    const allImages = getAllImages(currentGallery);
    if (allImages.length === 0) return;
    
    const imageData = allImages[currentImageIndex];
    const lightboxImg = document.getElementById('lightbox-img');
    const currentImgSpan = document.getElementById('current-img');
    
    lightboxImg.src = imageData.path;
    currentImgSpan.textContent = currentImageIndex + 1;
}

function changeImage(direction) {
    if (!currentGallery) return;
    
    const allImages = getAllImages(currentGallery);
    if (allImages.length === 0) return;
    
    currentImageIndex += direction;
    
    if (currentImageIndex < 0) {
        currentImageIndex = allImages.length - 1;
    } else if (currentImageIndex >= allImages.length) {
        currentImageIndex = 0;
    }
    
    updateLightboxImage();
}

// Close lightbox on click outside or escape key
document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') {
        closeLightbox();
    }
});

document.querySelector('.close-lightbox').addEventListener('click', closeLightbox);

document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            changeImage(-1);
        } else if (e.key === 'ArrowRight') {
            changeImage(1);
        }
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});
