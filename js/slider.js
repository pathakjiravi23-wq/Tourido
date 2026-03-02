const slider = document.getElementById('slider');
let scrollPos = 0;
let speed = 0.8; // Adjust for smoothness
let isPaused = false;
let isDragging = false;
let startX, scrollLeft;

// 1. Clone items for infinite loop
const items = [...slider.children];
items.forEach(item => {
    const clone = item.cloneNode(true);
    slider.appendChild(clone);
});

// 2. Continuous Animation Loop
function animate() {
    if (!isPaused && !isDragging) {
        scrollPos += speed;

        // Reset position for seamless looping (half of total width)
        if (scrollPos >= slider.scrollWidth / 2) {
            scrollPos = 0;
        }
        slider.scrollLeft = scrollPos;
    }
    requestAnimationFrame(animate);
}

// 3. Drag / Swipe Logic
const startDragging = (e) => {
    isDragging = true;
    slider.classList.add('active');
    startX = (e.pageX || e.touches[0].pageX) - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
};

const stopDragging = () => {
    isDragging = false;
    slider.classList.remove('active');
    // Sync the auto-scroll position with the manual scroll position
    scrollPos = slider.scrollLeft;
};

const move = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = (e.pageX || e.touches[0].pageX) - slider.offsetLeft;
    const walk = (x - startX) * 2; // Scroll speed multiplier
    slider.scrollLeft = scrollLeft - walk;
};

// 4. Event Listeners
// Mouse Events
slider.addEventListener('mousedown', startDragging);
slider.addEventListener('mouseup', stopDragging);
slider.addEventListener('mouseleave', () => {
    stopDragging();
    isPaused = false;
});
slider.addEventListener('mousemove', move);

// Touch Events (Mobile)
slider.addEventListener('touchstart', startDragging);
slider.addEventListener('touchend', stopDragging);
slider.addEventListener('touchmove', move);

// Pause on Hover
slider.addEventListener('mouseenter', () => isPaused = true);

// Start Animation
animate();









/* --- DESTINATIONS SECTION (Circular Loop) --- */
const destSlider = document.getElementById('dest-slider');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let isPausedDest = false;

// 1. Calculate how much to scroll based on current card size
const getScrollStep = () => {
    const firstCard = destSlider.querySelector('div');
    // Card width + the 32px gap (gap-8)
    return firstCard ? firstCard.offsetWidth + 32 : 400;
};

// 2. Logic to move Forward (and wrap to start)
const handleNext = () => {
    const step = getScrollStep();
    const isAtEnd = destSlider.scrollLeft + destSlider.offsetWidth >= destSlider.scrollWidth - 10;

    if (isAtEnd) {
        // Wrap to the very beginning
        destSlider.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
        destSlider.scrollBy({ left: step, behavior: 'smooth' });
    }
};

// 3. Logic to move Backward (and wrap to end)
const handlePrev = () => {
    const step = getScrollStep();
    const isAtStart = destSlider.scrollLeft <= 10;

    if (isAtStart) {
        // Wrap to the very end
        destSlider.scrollTo({ left: destSlider.scrollWidth, behavior: 'smooth' });
    } else {
        destSlider.scrollBy({ left: -step, behavior: 'smooth' });
    }
};

// 4. Auto-Scroll Timer Setup
let autoScrollTimer = setInterval(() => {
    if (!isPausedDest) handleNext();
}, 3500);

function resetTimer() {
    clearInterval(autoScrollTimer);
    autoScrollTimer = setInterval(() => {
        if (!isPausedDest) handleNext();
    }, 3500);
}

// 5. Event Listeners
nextBtn.addEventListener('click', () => {
    handleNext();
    resetTimer();
});

prevBtn.addEventListener('click', () => {
    handlePrev();
    resetTimer();
});

// Pause when mouse is over the slider
destSlider.addEventListener('mouseenter', () => isPausedDest = true);
destSlider.addEventListener('mouseleave', () => isPausedDest = false);