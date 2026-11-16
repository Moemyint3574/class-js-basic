// console.log('ready');

// データの準備（4つの絶景スポット）
const imageUrls = [
    'https://picsum.photos/id/1015/1200/600',
    'https://picsum.photos/id/1018/1200/600',
    'https://picsum.photos/id/1036/1200/600',
    'https://picsum.photos/id/1043/1200/600'
];

const titles = [
    '静寂に包まれる北欧のフィヨルド',
    '霧が流れるスコットランドの大自然',
    'どこまでも広がる白銀の雪原',
    '夕陽に染まる険しいアルプスの稜線'
];

const locations = [
    'ノルウェー / ガイランゲルフィヨルド',
    'イギリス / ハイランド地方',
    'アイスランド / ヴァトナヨークトル氷河',
    'スイス / ベルナー・オーバーラント'
];

const heroHeader = document.getElementById('hero-header');
const heroTitle = document.getElementById('hero-title');
const heroLocation = document.getElementById('hero-location');
const changeBgBtn = document.getElementById('change-bg-btn');

let preIndex = 1;

changeBgBtn.addEventListener('click', () => {
    let newIndex = Math.floor(Math.random() * imageUrls.length);

    while (newIndex === preIndex) {
        newIndex = Math.floor(Math.random() * imageUrls.length);
    }
    heroHeader.style.backgroundImage = `url(${imageUrls[newIndex]})`;
    heroTitle.textContent = `${titles[newIndex]}`;
    heroLocation.textContent = `${locations[newIndex]}`;
    preIndex = newIndex;
});

changeBgBtn.click();
