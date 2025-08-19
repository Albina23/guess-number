//Генеруємо випадкове число
let secretNumber = Math.floor(Math.random() * 100) +1;

document.getElementById('checkBtn').addEventListener('click', function(){
    let guess = Number(document.getElementById('guess').value);
    let message = document.getElementById('message');

    if (guess === secretNumber) {
        message.textContent="🎉Вгадав!";}
        else if (guess > secretNumber) {
            message.textContent="Моє число менше⬇️"; }
        else  {
            message.textContent="Моє число більше⬆️"; } 
});
 console.log('js працює');