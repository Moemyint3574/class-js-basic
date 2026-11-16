const fruits = ['りんご', 'バナナ', 'みかん'];
fruits[1] = 'いちご';
fruits.push('ぶどう');
console.log(fruits);

const steps = [
    'ようこそ！まずはアカウント登録を始めましょう。',
    'お名前とメールアドレスを入力してください。',
    '入力内容を確認し、利用規約に同意してください。',
    '登録が完了しました！サービスをお楽しみください🎉'
];

let currentIndex = 0;
const stepMessage = document.getElementById('step-message');
const stepIndicator = document.getElementById('step-indicator');
const nextBtn = document.getElementById('next-btn');
stepMessage.textContent = steps[currentIndex];
stepIndicator.textContent = `STEP ${currentIndex + 1} / ${steps.length}`;

nextBtn.addEventListener('click', () => {
    currentIndex++;

    if (currentIndex >= steps.length) {
        currentIndex = 0;
    }

    console.log(steps[currentIndex]);
    stepMessage.textContent = steps[currentIndex];
    stepIndicator.textContent = `STEP ${currentIndex + 1} / ${steps.length}`;
});

const newStepInput = document.getElementById('new-step-input');
const addBtn = document.getElementById('add-btn');

addBtn.addEventListener('click', () => {
    const newStep = newStepInput.value;

    if (newStepInput.value !== '') {
        steps.push(newStep);
    }

    stepIndicator.textContent = `STEP ${currentIndex + 1} / ${steps.length}`;
    newStepInput.value = '';

});

const removeBtn = document.getElementById('remove-btn');

removeBtn.addEventListener('click', () => {
    steps.pop();
    stepIndicator.textContent = `STEP ${currentIndex + 1} / ${steps.length}`;
});

// 問題A：1〜10のうち偶数だけを出力
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i); // => 2, 4, 6, 8, 10
    }
}

// 問題B：1〜10までの合計を計算
let total = 0;
for (let i = 1; i <= 10; i++) {
    total += i; // total に i を順番に足していく
}
console.log(`1〜10の合計は ${total} です`); // => "1〜10の合計は 55 です"

const menuList = document.getElementById('menu-list');

const menus = ['ホーム', 'サービス紹介', '制作実績', '会社概要', 'お問い合わせ'];

// 1. 生成するHTML文字列を溜めるための箱（最初は空っぽ）
let listHtml = '';

// 2. 配列の要素数だけループして <li> タグを繋げていく
for (let i = 0; i < menus.length; i++) {
    listHtml += `<li>${menus[i]}</li>`;
}

// 3. 完成したHTML文字列を ul 要素に流し込む
menuList.innerHTML = listHtml;
