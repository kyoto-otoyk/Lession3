let totalPrice = 5000;
const accountBalance = 4500;
const isVip = false;

if (isVip === true){
    const discount = totalPrice * 0.10
    totalPrice = totalPrice - discount
    console.log("Применена VIP-скидка 10%. Новая сумма покупки:" + totalPrice)
} if (accountBalance >= totalPrice) {
    console.log("Покупка совершена!")
} else {
    console.log("Недостаточно средств...")
}