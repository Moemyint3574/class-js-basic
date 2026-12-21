const slideImages = [
    'https://picsum.photos/id/1015/800/420',
    'https://picsum.photos/id/1018/800/420',
    'https://picsum.photos/id/1036/800/420',
    'https://picsum.photos/id/1043/800/420'
];

const slideTags = ['FJORD', 'HIGHLAND', 'GLACIER', 'ALPS'];

const slideTitles = [
    '静寂に包まれる北欧のフィヨルド',
    '霧が流れるスコットランドの大自然',
    'どこまでも広がる白銀の雪原',
    '夕陽に染まる険しいアルプスの稜線'
];

let currentIndex = 0;
let slideTimerId = null;

const slideImg = document.getElementById('slide-img');
const slideTag = document.getElementById('slide-tag');
const slideTitle = document.getElementById('slide-title');
const dotBtns = document.querySelectorAll(".dot-btn");

const showSlide = (index) => {
    if (index < 0) {
        index = slideImages.length - 1;
    } else if (index >= slideImages.length) {
        index = 0;
    }
    currentIndex = index;
    slideImg.setAttribute('src', slideImages[currentIndex]);
    slideTag.textContent = slideTags[currentIndex];
    slideTitle.textContent = slideTitles[currentIndex];

    for (let i = 0; i < dotBtns.length; i++) {
        dotBtns[i].classList.remove('is-active');
    }
    dotBtns[currentIndex].classList.add('is-active');
};

const startAutoPlay = () => {
    if (slideTimerId !== null) {
        return;
    }

    slideTimerId = setInterval(() => {
        currentIndex++;
        if (currentIndex >= slideImages.length) {
            currentIndex = 0;
        }
        slideImg.setAttribute('src', slideImages[currentIndex]);
        slideTag.textContent = slideTags[currentIndex];
        slideTitle.textContent = slideTitles[currentIndex];
    }, 3000);
};

const stopAutoPlay = () => {
    if (slideTimerId !== null) {
        clearInterval(slideTimerId);
        slideTimerId = null;
    }
};

const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const sliderBox = document.getElementById('slider-box');
const sliderStatus = document.getElementById('slider-status');

showSlide(0);
startAutoPlay();


nextBtn.addEventListener('click', () => {
    showSlide(currentIndex + 1);
    stopAutoPlay();
    startAutoPlay();
});

prevBtn.addEventListener('click', () => {
    showSlide(currentIndex - 1);
    stopAutoPlay();
    startAutoPlay();
});

for (let i = 0; i < dotBtns.length; i++) {
    dotBtns[i].addEventListener('click', () => {
        showSlide(i);
        stopAutoPlay();
        startAutoPlay();
    });
};

sliderBox.addEventListener('mouseenter', () => {
    stopAutoPlay();
    sliderStatus.classList.add('is-paused');
    sliderStatus.textContent = '一時停止中';
});

sliderBox.addEventListener('mouseleave', () => {
    startAutoPlay();
    sliderStatus.classList.remove('is-paused');
    sliderStatus.textContent = '自動再生中（3秒間隔）';
});
