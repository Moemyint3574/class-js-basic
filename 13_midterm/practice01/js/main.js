// 13_中間総合演習（前半）
console.log('practice01 ready');

// ==================================================
// 【課題1】いいねボタンとカウント表示（単元1・2・3）
// ==================================================
const likeStatus = document.getElementById('like-status');
const likeBtn = document.getElementById('like-btn');

let likeCount = 0;

likeBtn.addEventListener('click', () => {
    likeBtn.classList.toggle('is-liked');


    if (likeBtn.classList.contains('is-liked')) {
        likeCount++;
        likeBtn.textContent = '♥ いいね済み';
    } else {
        likeCount--;
        likeBtn.textContent = '♡ いいねする';
    }

    likeStatus.textContent = `現在のいいね数：${likeCount}件`;
});

// ==================================================
// 【課題2】ポイントに応じた会員ランク判定（単元4：if文）
// ==================================================
const pointDisplay = document.getElementById('point-display');
const rankBadge = document.getElementById('rank-badge');
const addPointBtn = document.getElementById('add-point-btn');
const resetPointBtn = document.getElementById('reset-point-btn');

let points = 0;

addPointBtn.addEventListener('click', () => {
    points += 15;
    pointDisplay.textContent = `現在のポイント：${points}pt`;
    rankBadge.classList.remove('is-silver', 'is-gold');

    if (points >= 60) {
        rankBadge.textContent = 'ゴールド会員';
        rankBadge.classList.add('is-gold');
    } else if (points >= 30) {
        rankBadge.textContent = 'シルバー会員';
        rankBadge.classList.add('is-silver');
    } else {
        rankBadge.textContent = 'ブロンズ会員';
    }
});

resetPointBtn.addEventListener('click', () => {
    points = 0;
    pointDisplay.textContent = `現在のポイント：0pt`;
    rankBadge.textContent = 'ブロンズ会員';
    rankBadge.classList.remove('is-silver', 'is-gold');
});

// ==================================================
// 【課題3】パスワードの表示・非表示切替（単元4：属性操作）
// ==================================================
const passwordInput = document.getElementById('password-input');
const togglePwBtn = document.getElementById('toggle-pw-btn');

togglePwBtn.addEventListener('click', () => {
    const currentType = passwordInput.getAttribute('type');

    if (currentType === 'password') {
        passwordInput.setAttribute('type', 'text');
        togglePwBtn.textContent = '隠す';
    } else {
        passwordInput.setAttribute('type', 'password');
        togglePwBtn.textContent = '表示する';
    }
});


// ==================================================
// 【課題4】持ち物リストの追加・表示（単元5：配列とfor文）
// ==================================================
const itemInput = document.getElementById('item-input');
const addItemBtn = document.getElementById('add-item-btn');
const itemList = document.getElementById('item-list');

let items = [];
addItemBtn.addEventListener('click', () => {
    const newItem = itemInput.value;

    if (newItem !== '') {
        items.push(newItem);

        itemInput.value = '';

        let listHtml = '';

        // 2. 配列の要素数だけループして <li> タグを繋げていく
        for (let i = 0; i < items.length; i++) {
            listHtml += `<li>${items[i]}</li>`;
        }

        // 3. 完成したHTML文字列を ul 要素に流し込む
        itemList.innerHTML = listHtml;
    }
});

// ==================================================
// 【課題5】サイズ選択の排他制御（単元5：querySelectorAll）
// ==================================================
const sizeBtns = document.querySelectorAll('.size-btn');
const sizeResult = document.getElementById('size-result');

for (let i = 0; i < sizeBtns.length; i++) {

    sizeBtns[i].addEventListener("click", () => {

        for (let j = 0; j < sizeBtns.length; j++) {
            sizeBtns[j].classList.remove("is-active");
        }

        sizeBtns[i].classList.add("is-active");

        sizeResult.textContent =
            `選択中のサイズ：${sizeBtns[i].textContent}`;

    });

}
