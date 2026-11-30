const gadgetBtns = document.querySelectorAll('.gadget-btn');
const gadgetTitle = document.getElementById('gadget-title');
const gadgetPrice = document.getElementById('gadget-price');
const openDetailBtn = document.getElementById('open-detail-btn');
const detailModal = document.getElementById('detail-modal');
const modalOverlay = document.getElementById('modal-overlay');
const closeIconBtn = document.getElementById('close-icon-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const modalGadgetTitle = document.getElementById('modal-gadget-title');
const modalGadgetDesc = document.getElementById('modal-gadget-desc');

const gadgetTitles = ['ワイヤレスイヤホン', 'スマートウォッチ', 'モバイルバッテリー'];
const gadgetPrices = ['12,800円', '24,500円', '4,980円'];
const gadgetDescs = [
    'ノイズキャンセリング機能を搭載し、最大24時間再生可能なコンパクトモデルです。',
    '毎日の歩数や睡眠を自動で記録し、通知も手元で確認できる軽量モデルです。',
    'スマートフォンを約3回フル充電できる大容量と急速充電に対応しています。'
];

let currentGadgetIndex = 0;

/*動的にテキストを挿入
for (let i = 0; i < gadgetBtns.length; i++) {
  gadgetBtns[i].textContent = gadgetTitles[i];
}*/

/*ボタン自体を挿入(html mr twr pyin sayar mo lo bl divclass tabgroup ko a lwat htr pe js htal pyoung yone pl)
const tabGroup = document.querySelector('.tab-group');
let tabGroupInner = '';

for (let i = 0; i < gadgetTitles.length; i++) {
    tabGroupInner += `<button type="button" class="gadget-btn">${gadgetTitles[i]}</button>`
}
tabGroup.innerHTML = tabGroupInner;

// 生成してから要素を取得する
const gadgetBtns = document.querySelectorAll('.gadget-btn'); */

const showGadget = (index) => {
    currentGadgetIndex = index;
    gadgetTitle.textContent = gadgetTitles[index];
    gadgetPrice.textContent = gadgetPrices[index];

    for (let i = 0; i < gadgetBtns.length; i++) {
        gadgetBtns[i].classList.remove('is-active');
    }
    gadgetBtns[index].classList.add('is-active');

};

const openDetailModal = () => {
    modalGadgetTitle.textContent = gadgetTitles[currentGadgetIndex];
    modalGadgetDesc.textContent = gadgetDescs[currentGadgetIndex];

    detailModal.classList.add('is-open');

};

const closeDetailModal = () => {
    detailModal.classList.remove('is-open');

};

showGadget(0);

for (let i = 0; i < gadgetBtns.length; i++) {
    gadgetBtns[i].addEventListener('click', () => {
        showGadget(i);
    });
}

openDetailBtn.addEventListener('click', openDetailModal);

closeIconBtn.addEventListener('click', closeDetailModal);
closeModalBtn.addEventListener('click', closeDetailModal);
modalOverlay.addEventListener('click', closeDetailModal);
