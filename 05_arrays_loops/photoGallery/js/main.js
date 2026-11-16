const mainImg = document.getElementById('main-img');
const captionText = document.getElementById('caption-text');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const thumbs = document.querySelectorAll('.thumb-img');

let currentIndex = 0;

for (let i = 0; i < thumbs.length; i++) {
    thumbs[i].addEventListener('click', () => {
        currentIndex = i;

        const newSrc = thumbs[currentIndex].getAttribute('src');
        const newAlt = thumbs[currentIndex].getAttribute('alt');

        mainImg.setAttribute('src', newSrc);
        mainImg.setAttribute('alt', newAlt);

        captionText.textContent = `${currentIndex + 1}/${thumbs.length} : ${newAlt}`;

        for (let j = onabort; j < thumbs.length; j++) {
            thumbs[j].classList.remove('is-active');
        }

        thumbs[currentIndex].classList.add('is-active');
    });
}

nextBtn.addEventListener('click', () => {
    currentIndex++;

    if (currentIndex >= thumbs.length) {
        currentIndex = 0;
    }

    const newSrc = thumbs[currentIndex].getAttribute('src');
    const newAlt = thumbs[currentIndex].getAttribute('alt');
    mainImg.setAttribute('src', newSrc);
    mainImg.setAttribute('alt', newAlt);
    captionText.textContent = `${currentIndex + 1} / ${thumbs.length} : ${newAlt}`;

    for (let j = 0; j < thumbs.length; j++) {
        thumbs[j].classList.remove('is-active');
    }
    thumbs[currentIndex].classList.add('is-active');
});

prevBtn.addEventListener('click', () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = thumbs.length - 1;
    }

    const newSrc = thumbs[currentIndex].getAttribute('src');
    const newAlt = thumbs[currentIndex].getAttribute('alt');
    mainImg.setAttribute('src', newSrc);
    mainImg.setAttribute('alt', newAlt);
    captionText.textContent = `${currentIndex + 1}/${thumbs.length}: ${newAlt}`;

    for (let j = 0; j < thumbs.length; j++) {
        thumbs[j].classList.remove('is-active');
    }

    thumbs[currentIndex].classList.add('is-active');
});
