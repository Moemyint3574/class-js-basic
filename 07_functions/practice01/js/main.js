function showWelcome() {
    console.log('Welcome');
}

showWelcome();

const greet = function () {
    console.log('konnichiha');
}
greet();

const showGreet = () => {
    console.log('hello');
}
showGreet();

//exercise01
const printLog = () => {
    console.log('-- システムチェック開始 ---');
    console.log('異常はありませんでした。');
}
printLog();
printLog();

//exercise02
const cartDisplay = document.getElementById('cart-display');
const addCartBtn = document.getElementById('add-cart-btn');
const clearCartBtn = document.getElementById('clear-cart-btn');

let itemCount = 0;
const clearCart = () => {
    itemCount = 0;
    cartDisplay.textContent = 'カートに商品はありません（0点）';
    cartDisplay.classList.remove('has-item');
}
clearCart();

addCartBtn.addEventListener('click', () => {
    itemCount++;
    cartDisplay.textContent = `現在カートに ${itemCount}点 の商品が入っています`;
    cartDisplay.classList.add('has-item');
});

clearCartBtn.addEventListener('click', () => {
    clearCart();
});
// clearCartBtn.addEventListener('click', clearCart);apaw ka hr ko d lo yay ll ya dl
// but d lo yay yin clearCart()so pe ma yay ya buu 👎

const greetUser = (userName = 'Guest', count = 0) => {
    console.log(`こんにちは、${userName}さん。${count}回目の訪問です。`);
};

greetUser();

// exercise03
const orderDrink = (drink, size = 'M') => {
    console.log(`注文：${drink}（${size}サイズ） `);
};

orderDrink('アイスコーヒー', 'L');
orderDrink('オレンジジュース');

// exercise04
const alertBanner = document.getElementById('alert-banner');
const successBtn = document.getElementById('success-btn');
const warningBtn = document.getElementById('warning-btn');
const errorBtn = document.getElementById('error-btn');

const updateBanner = (message = 'データの保存が完了しました。',
    typeClass = 'is-success') => {
    alertBanner.textContent = message;
    alertBanner.classList.remove('is-success', 'is-warning', 'is-error');
    alertBanner.classList.add(typeClass);
};

successBtn.addEventListener('click', () => {
    updateBanner('データの保存が完了しました。', 'is-success');
});

warningBtn.addEventListener('click', () => {
    updateBanner('ストレージの残り容量が少なくなっています。', 'is-warning');
});

errorBtn.addEventListener('click', () => {
    updateBanner('通信エラーが発生しました。再試行してください。', 'is-error');
});
//dr ko arrays thatmhat pe dok for bun nk lote addeventlistener nk lote yin po lwal lout

// exercise04 another pattern
// const btns = document.querySelectorAll('.action-btn');
// const msgs = ['データの保存が完了しました。', 'ストレージの残り容量が少なくなっています。', '通信エラーが発生しました。再試行してください。'];
// const classes = ['is-success', 'is-warning', 'is-error']

// for (let i = 0; i < btns.length; i++) {
//     btns[i].addEventListener('click', () => {
//         alertBanner.textContent = msgs[i];
//         alertBanner.classList.remove('is-success', 'is-warning', 'is-error');
//         alertBanner.classList.add(classes[i]);
//     });
// };

const addNumbers = (a, b) => {
    const sum = a + b;
    return sum;
};

console.log(addNumbers(10, 20));

const buyTicket = (age) => {
    if (age < 18) {
        console.log('未成年お断り');
        return;//return ma yay yin else{}nk yay dr.same meaning pl
    }
    console.log('先に進んでください');
};

buyTicket(20);

const calcTaxPrice = (price) => {
    const tax = Math.floor(price * 1.1);
    return tax;
};

console.log(calcTaxPrice(500));

// extra exercise
// 身長(cm)と体重(kg)を渡したらBMIを計算して返す
const calcBMI = (height, weight) => {
    const heightM = height / 100;
    return weight / (heightM * heightM);
};

console.log(calcBMI(168, 54));

// exercise05
const priceResult = document.getElementById('price-result');
const coffeeBtn = document.getElementById('coffee-btn');
const lunchBtn = document.getElementById('lunch-btn');

coffeeBtn.addEventListener('click', () => {
    const totalPrice = calcTaxPrice(500);
    priceResult.textContent = `ブレンドコーヒー：税込 ${totalPrice}円`;
});

lunchBtn.addEventListener('click', () => {
    const totalPrice = calcTaxPrice(1200);
    priceResult.textContent = `ランチセット：税込 ${totalPrice}円`;
});

// const updateMenu=(name,price)=>{
// const total=calcTaxPrice(price);
// priceResult.textContent=`${name}:tax${total}yen`;
// };
