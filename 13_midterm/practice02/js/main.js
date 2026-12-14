// 13_中間総合演習（後半）
console.log('practice02 ready');

// ==================================================
// 【課題6】今日のランチ抽選（単元6：Mathオブジェクト）
// ==================================================
const lunchBtn = document.getElementById('lunch-btn');
const lunchResult = document.getElementById('lunch-result');
const lunchMenus = ['カレーライス', '醤油ラーメン', 'ハンバーグ定食', 'サーモン丼', 'パスタ'];

lunchBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * lunchMenus.length);

    lunchResult.textContent = lunchMenus[randomIndex];
});
// ==================================================
// 【課題7】連続重複なしのテーマカラー切替（単元6：while文）
// ==================================================
const themeBox = document.getElementById('theme-box');
const themeBtn = document.getElementById('theme-btn');
const themeName = document.getElementById('theme-name');

const themeClasses = ['theme-blue', 'theme-green', 'theme-pink', 'theme-dark'];
const themeLabels = ['オーシャンブルー', 'フォレストグリーン', 'サクラピンク', 'ナイトダーク'];

let lastThemeIndex = -1;
themeBtn.addEventListener('click', () => {
    let newIndex = Math.floor(Math.random() * themeClasses.length);

    while (newIndex === lastThemeIndex) {
        newIndex = Math.floor(Math.random() * themeClasses.length);
    }

    for (let i = 0; i < themeClasses.length; i++) {
        themeBox.classList.remove(themeClasses[i]);
    }

    themeBox.classList.add(themeClasses[newIndex]);

    themeName.textContent = `現在のテーマ：${themeLabels[newIndex]}`;

    lastThemeIndex = newIndex;

});
// ==================================================
// 【課題8】二度と当たらない景品ガチャ（単元6：splice）
// ==================================================
const gachaResult = document.getElementById('gacha-result');
const gachaRemaining = document.getElementById('gacha-remaining');
const gachaBtn = document.getElementById('gacha-btn');

const prizes = [
    '特賞：ワイヤレスヘッドホン',
    '1等：ギフト券 3,000円分',
    '2等：オリジナルマグカップ',
    '3等：ロゴステッカー'
];

gachaBtn.addEventListener('click', () => {
    if (prizes.length > 0) {
        const randomIndex = Math.floor(Math.random() * prizes.length);

        const selected = prizes.splice(randomIndex, 1)[0];

        gachaResult.textContent = selected;

        if (prizes.length > 0) {
            gachaRemaining.textContent = `残りの景品：${prizes.length}個`;
        } else {
            gachaRemaining.textContent = `'すべての景品が終了しました'`;
            gachaBtn.setAttribute('disabled', 'true');
        }
    }
});
// ==================================================
// 【課題9】セール割引シミュレーター（単元7：引数とreturn）
// ==================================================
const discountResult = document.getElementById('discount-result');
const itemABtn = document.getElementById('item-a-btn');
const itemBBtn = document.getElementById('item-b-btn');

const calcDiscountPrice = (price, rate) => {
    const discountPrice = price * (100 - rate) / 100;

    return Math.floor(discountPrice);
};

// d lo myo ll yay lo ya dl
// const calcDiscountPrice = (price, rate) => {
//     return Math.floor(price * (100 - rate) / 100);
// };

itemABtn.addEventListener('click', () => {
    const result = calcDiscountPrice(10000, 20);
    discountResult.textContent = `割引後価格：${result}円`;
});

itemBBtn.addEventListener('click', () => {
    const result = calcDiscountPrice(15000, 30);
    discountResult.textContent = `割引後価格：${result}円`;
});
// ==================================================
// 【課題10】映画チケット料金シミュレーター（単元7：総合）
// ==================================================
//dr a khat sone pl** 正解 ko pyan kyi yan**
const ticketTypeBtns = document.querySelectorAll(".ticket-type-btn");
const lateShowBtn = document.querySelector("#late-show-btn");
const ticketMinus = document.querySelector("#ticket-minus");
const ticketPlus = document.querySelector("#ticket-plus");
const ticketCountDisplay = document.querySelector("#ticket-count");
const ticketTotal = document.querySelector("#ticket-total");

const ticketPrices = [1800, 1500, 1000];

let ticketIndex = 0;
let ticketCount = 1;
let isLateShow = false;

const calcTicketPrice = (unitPrice, count, isLateShow) => {

    let total = unitPrice * count;

    if (isLateShow === true) {
        total = Math.floor(total * 0.8);
    }

    return total;
};

const updateTicketView = () => {

    for (let i = 0; i < ticketTypeBtns.length; i++) {

        ticketTypeBtns[i].classList.remove("is-active");

    }

    ticketTypeBtns[ticketIndex].classList.add("is-active");

    ticketCountDisplay.textContent = ticketCount;

    const total = calcTicketPrice(
        ticketPrices[ticketIndex],
        ticketCount,
        isLateShow
    );

    ticketTotal.textContent = `${total.toLocaleString()}円`;

};

for (let i = 0; i < ticketTypeBtns.length; i++) {

    ticketTypeBtns[i].addEventListener("click", () => {

        ticketIndex = i;

        updateTicketView();

    });

}

lateShowBtn.addEventListener("click", () => {

    isLateShow = !isLateShow;

    lateShowBtn.classList.toggle("is-on");

    if (isLateShow === true) {
        lateShowBtn.textContent = 'レイトショー割引（20%OFF）：ON';
    } else {
        lateShowBtn.textContent = 'レイトショー割引（20%OFF）：OFF';
    }

    updateTicketView();

});

ticketPlus.addEventListener("click", () => {

    if (ticketCount < 6) {
        ticketCount++;
    }

    updateTicketView();

});

ticketMinus.addEventListener("click", () => {

    if (ticketCount > 1) {
        ticketCount--;
    }

    updateTicketView();

});

updateTicketView();
