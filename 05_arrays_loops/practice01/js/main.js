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
