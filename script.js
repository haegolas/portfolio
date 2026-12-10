// --- Slider Logic ---
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicator');
const video = document.getElementById('slider-video');
const totalSlides = slides.length;
let slideInterval;

function updateSlider() {
    slides.forEach((slide, index) => {
        if (index === currentSlide) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });

    indicators.forEach((indicator, index) => {
        if (index === currentSlide) {
            indicator.classList.remove('bg-white/40');
            indicator.classList.add('bg-amber-400');
        } else {
            indicator.classList.remove('bg-amber-400');
            indicator.classList.add('bg-white/40');
        }
    });

    // Video handling (Slide index 3 = 4번째 슬라이드)
    if (video) {
        if (currentSlide === 3) {
            video.currentTime = 0;
            video.play().catch(() => console.log("브라우저 정책으로 자동 재생이 대기 상태입니다."));
            clearInterval(slideInterval);
        } else {
            video.pause();
            startAutoSlide();
        }
    }
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

function startAutoSlide() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000); // 5초마다 자동 전환
}

// Initialize slider
startAutoSlide();

// --- Code Copy Logic ---
function copyCode() {
    const codeElement = document.querySelector('#code-review pre code');
    const codeContent = codeElement ? codeElement.innerText : '';
    const copyText = document.getElementById('copy-text');

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(codeContent).then(() => {
            showCopiedFeedback(copyText);
        }).catch(() => {
            fallbackCopy(codeContent, copyText);
        });
    } else {
        fallbackCopy(codeContent, copyText);
    }
}

function fallbackCopy(text, copyTextElement) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();

    try {
        document.execCommand('copy');
        showCopiedFeedback(copyTextElement);
    } catch (err) {
        console.error('Failed to copy text: ', err);
    }

    document.body.removeChild(textarea);
}

function showCopiedFeedback(copyTextElement) {
    if (!copyTextElement) return;
    copyTextElement.innerText = 'Copied!';
    setTimeout(() => {
        copyTextElement.innerText = 'Copy';
    }, 2000);
}