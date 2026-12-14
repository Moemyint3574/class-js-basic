// setTimeout(() => {
//     console.log('3秒');
// }, 3000);

// exercise01
const copyBtn = document.getElementById('copy-btn');
let copyTimerId = null;

copyBtn.addEventListener('click', () => {
    if (copyTimerId !== null) {
        clearTimeout(copyTimerId);
    }
    copyBtn.textContent = 'コピーしました';
    copyBtn.classList.add('is-copied');

    copyTimerId = setTimeout(() => {
        copyBtn.textContent = 'URLをコピー';
        copyBtn.classList.remove('is-copied');
        copyTimerId = null;
    }, 2000);
});

// exercise02
const counterDisplay = document.getElementById('counter-display');
const counterStarterBtn = document.getElementById('counter-start-btn');
let count = 0;
let counterTimerId = null;

counterStarterBtn.addEventListener('click', () => {
    if (copyTimerId !== null) {
        return;
    }

    counterTimerId = setInterval(() => {
        count++;
        counterDisplay.textContent = `現在のカウント：${count}`;
    }, 1000);
});

const timerId = setInterval(() => {
    console.log('実行されました');
}, 1000);

console.log(timerId);
clearInterval(timerId);

// exercise03
const saveBtn = document.getElementById('save-btn');
const toast = document.getElementById('toast');
let toastTimerId = null;

saveBtn.addEventListener('click', () => {
    if (toastTimerId !== null) {
        clearTimeout(toastTimerId);
    }
    toast.classList.add('is-visible');

    toastTimerId = setTimeout(() => {
        toast.classList.remove('is-visible');
        toastTimerId = null;
    }, 3000);
});

// exercise04
const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');
let seconds = 0;
let stopwatchId = null;

startBtn.addEventListener('click', () => {
    if (stopwatchId !== null) {
        return;
    }
    stopwatchId = setInterval(() => {
        seconds++;
        timerDisplay.textContent = `${seconds}`;
    }, 1000);
});

stopBtn.addEventListener('click', () => {
    if (stopwatchId !== null) {
        clearInterval(stopwatchId);
        stopwatchId = null;
    }
});

resetBtn.addEventListener('click', () => {
    if (stopwatchId !== null) {
        clearInterval(stopwatchId);
        stopwatchId = null;
    }
    seconds = 0;
    timerDisplay.textContent = seconds;
});

/*other answer(exercise04)
const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');

let seconds = 0;
let stopwatchId = null;

// タイマーを停止する共通関数
const stopTimer = () => {
  if (stopwatchId !== null) {
    clearInterval(stopwatchId);
    stopwatchId = null;
  }
};

// スタートボタン
startBtn.addEventListener('click', () => {
  // 二重起動防止
  if (stopwatchId !== null) {
    return;
  }

  stopwatchId = setInterval(() => {
    seconds++;
    timerDisplay.textContent = seconds;
  }, 1000);
});

// ストップボタン
stopBtn.addEventListener('click', () => {
  stopTimer();
});

// リセットボタン
resetBtn.addEventListener('click', () => {
  stopTimer();
  seconds = 0;
  timerDisplay.textContent = seconds;
}); */
