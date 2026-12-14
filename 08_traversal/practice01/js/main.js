console.log('practice01 ready');
//exercise01
const memoBtn = document.querySelectorAll('.memo-btn');

for (let i = 0; i < memoBtn.length; i++) {
    memoBtn[i].addEventListener('click', () => {
        memoBtn[i].parentElement.classList.toggle('is-active');
        memoBtn[i].nextElementSibling.classList.toggle('is-visible');
    });
};

//exercise02
const faqQuestion = document.querySelectorAll('.faq-question');

for (let i = 0; i < faqQuestion.length; i++) {
    faqQuestion[i].addEventListener('click', () => {
        faqQuestion[i].closest('.faq-item').classList.toggle('is-open');
    });
};
