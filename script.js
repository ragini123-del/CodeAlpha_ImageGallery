// Images ka list
const images = [
  "images/gill.avif",
  "images/biti.jpg",
  "images/watch.jpeg",
  "images/kon.jpg",
  "images/box7_image.jpg",
  "images/logo.jpg",
  "images/little.jpg",
  "images/ram.jpg",
  "images/th.jpeg",
  "images/honey.jpg",
  "images/rajni.jpg",
];

const gallery = document.getElementById("gallery");
const fullscreenBtn = document.getElementById("fullscreenBtn");

// Fullscreen toggle function
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    lightbox.requestFullscreen().catch(err => {
      console.log(`Error: ${err.message}`);
    });
    fullscreenBtn.textContent = "❌ Exit Fullscreen";
  } else {
    document.exitFullscreen();
    fullscreenBtn.textContent = "🔳 Fullscreen";
  }
}

// Button click event
fullscreenBtn.addEventListener("click", toggleFullscreen);

// ESC दबाने पर exit fullscreen (browser handle karta hai, par button text reset karte hain)
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) {
    fullscreenBtn.textContent = "🔳 Fullscreen";
  }
});

// Lightbox elements
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const playPauseBtn = document.getElementById("playPauseBtn");
const counter = document.getElementById("counter");
const thumbnailsContainer = document.getElementById("thumbnails");


// Zoom buttons
const zoomInBtn = document.getElementById("zoomInBtn");
const zoomOutBtn = document.getElementById("zoomOutBtn");

// Initial zoom scale
let scale = 1;

// Zoom In
zoomInBtn.addEventListener("click", () => {
  scale += 0.1; // 10% zoom in
  lightboxImg.style.transform = `scale(${scale})`;
});

// Zoom Out
zoomOutBtn.addEventListener("click", () => {
  if (scale > 0.2) { // minimum size limit
    scale -= 0.1;
    lightboxImg.style.transform = `scale(${scale})`;
  }
});




let currentIndex = 0;
let slideshowInterval = null;
let isPlaying = true; // default me slideshow chalu

//Thumbnails create karna
images.forEach((src, index) => {
  const thumb = document.createElement("img");
  thumb.src = src;
  thumb.addEventListener("click", () => {
    currentIndex = index;
    updateImage();
  });
  thumbnailsContainer.appendChild(thumb);
});



// Images dynamically add karna
images.forEach((src, index) => {
  const img = document.createElement("img");
  img.src = src;
  
  img.addEventListener("click", () => {
    currentIndex = index;
    openLightbox();
  });

  gallery.appendChild(img);
});

// Lightbox open
function openLightbox() {
  lightbox.style.display = "flex";
  updateImage();
  startSlideshow(); // open hote hi slideshow start
  playPauseBtn.textContent = "⏸ Pause";
  isPlaying = true;
}



// Update image + counter
function updateImage() {
  lightboxImg.src = images[currentIndex];
  counter.textContent = `${currentIndex + 1} / ${images.length}`;


// Thumbnails active highlight
  const thumbs = thumbnailsContainer.querySelectorAll("img");
  thumbs.forEach((thumb, i) => {
    thumb.classList.toggle("active", i === currentIndex);
  });
}


// Close button
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
  stopSlideshow();
});

// Previous button
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage();
});

// Next button
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage();
});

// Click outside image to close
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
    stopSlideshow();
  }
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "flex") {
    if (e.key === "ArrowLeft") {
      prevBtn.click();
    } else if (e.key === "ArrowRight") {
      nextBtn.click();
    } else if (e.key === "Escape") {
      closeBtn.click();
    }
  }
});

// Slideshow functions
function startSlideshow() {
  stopSlideshow(); // purana interval clear
  slideshowInterval = setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;
    updateImage();
  }, 3000); // har 3 sec me next image
}

function stopSlideshow() {
  if (slideshowInterval) {
    clearInterval(slideshowInterval);
    slideshowInterval = null;
  }
}

// Play/Pause button
playPauseBtn.addEventListener("click", () => {
  if (isPlaying) {
    stopSlideshow();
    playPauseBtn.textContent = "▶ Play";
  } else {
    startSlideshow();
    playPauseBtn.textContent = "⏸ Pause";
  }
  isPlaying = !isPlaying;
});
