//object
const user = {
    name: '田中太朗',
    age: 20,
    role: 'Webデザインナー'
};

console.log(user.name);//dot nk yay nee
console.log(user['age']);//blanket nk yay nee

let key = 'role';
console.log(user[key]);

//exercise01
const userProfile = {
    name: '山田 花子',
    role: 'フロントエンドエンジニア',
    bio: 'JavaScriptとUIアニメーションの設計が得意です。'
};

const userName = document.getElementById('user-name');
const userRole = document.getElementById('user-role');
const userBio = document.getElementById('user-bio');

userName.textContent = userProfile.name;
userRole.textContent = userProfile.role;
userBio.textContent = userProfile.bio;

//exercise02 kobr thar object that mhat pee lote ya dr
const statusBtn = document.getElementById('status-btn');

const btnConfig = {
    text: '申し込む',
    bgColor: '#3182ce',
    className: 'is-rounded'
};

statusBtn.textContent = btnConfig.text;
statusBtn.style.backgroundColor = btnConfig.bgColor;
statusBtn.classList.add(btnConfig.className);

// object hairetsu
const plans = [
    { title: '北海道', price: 3500 },
    { title: '京都', price: 2800 },
];

for (let i = 0; i < plans.length; i++) {
    console.log(`${plans[i].title}：${plans[i].price}円`);
}

//exercise03
const products = [
    { name: 'メカニカルキーボード', price: 12800, category: '周辺機器' },
    { name: 'USB-C ハブ', price: 4500, category: 'アクセサリー' },
    { name: 'モニターライト', price: 6900, category: 'デスク用品' }
];

const productList = document.getElementById('product-list');
productList.innerHtml = `<div class="product-grid"></div>`;
