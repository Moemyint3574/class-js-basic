//exercise01
const countdownDisplay = document.getElementById('countdown-display');
const countdownStatus = document.getElementById('countdown-status');
const countdownBtn = document.getElementById('countdown-btn');
let remainTime = 5;
let countdownId = null

countdownBtn.addEventListener('click', (e) => {
    //早期リタン
    if (countdownId !== null) {
        return;
    }
    remainTime = 5;
    countdownDisplay.classList.remove('is-finished');
    countdownStatus.textContent = '計測中...';

    countdownId = setInterval(() => {
        remainTime--;
        countdownDisplay.textContent = remainTime;

        if (remainTime === 0) {
            clearInterval(countdownId);
            countdownId = null;
            countdownDisplay.classList.add('is-finished');
            countdownStatus.textContent = '時間になりました';
        }
    }, 1000);
});

//exercise02
const tickerText = document.getElementById('ticker-text');
const newsList = [
    '【お知らせ】冬期講習の受付を開始しました。',
    '【メンテナンス】12月20日 深夜2:00〜4:00は停止します。',
    '【特集】Web制作に役立つJS基礎テクニック公開中。'
];
let newsIndex = 0;
let tickerTimerId = null;

const startTicker = () => {
    if (tickerTimerId !== null) {
        return;
    }
    tickerTimerId = setInterval(() => {
        newsIndex++;
        if (newsIndex >= newsList.length) {
            newsIndex = 0;
        }
        tickerText.textContent = newsList[newsIndex];
    }, 2000);
};

tickerText.textContent = newsList[0];
startTicker();

//exercise03
const tickerBox = document.getElementById('ticker-box');
const hoverStatus = document.getElementById('hover-status');

const stopTicker = () => {
    if (tickerTimerId !== null) {
        clearInterval(tickerTimerId);
        tickerTimerId = null;
    }
};

tickerBox.addEventListener('mouseenter', (e) => {
    stopTicker();
    tickerBox.classList.add('is-paused');
    hoverStatus.textContent = '状態：一時停止中';
});

tickerBox.addEventListener('mouseleave', (e) => {
    startTicker();
    tickerBox.classList.remove('is-paused');
    hoverStatus.textContent = '状態：自動再生中（マウスを乗せると一時停止）';
});
