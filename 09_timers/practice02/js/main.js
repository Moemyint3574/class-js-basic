const countdownDisplay = document.getElementById('countdown-display');
const countdownStatus = document.getElementById('countdown-status');
const countdownBtn = document.getElementById('countdown-btn');
let remainTime = 5;
let countdownId = null

countdownBtn.addEventListener('click', () => {
    if (countdownId !== null) {
        return;
    }
    remainTime = 0;
    countdownDisplay.classList.remove('is-finished');
    countdownStatus.textContent = '計測中...';

    countdownId = setInterval(() => {
        remainTime - 1;
        countdownDisplay.textContent = `${remainTime}`;

        if (remainTime === 0) {
            clearInterval(countdownId);
            countdownId = null;
        }
        countdownDisplay.classList.add('is-finished');
        countdownStatus.textContent = '時間になりました';
    }, 1000);
});
