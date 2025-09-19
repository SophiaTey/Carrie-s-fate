const img = document.querySelector('#myImg');
const text = document.querySelector('h2');

const buttonOne = document.querySelector('#one');
const buttonTwo = document.querySelector('#two');

buttonOne.addEventListener('click', mrBig);
buttonTwo.addEventListener('click', aidan);

function mrBig() {
    img.setAttribute('src' , 'https://import.cdn.thinkific.com/397660/tHvzXfKXRZSrQ4IHQC9q_5.jpg');// благодаря setAttribute мы добавляем новую кратнку при нажатие на кнопку.в скобках пишем срс и ссылка на фотку
    text.textContent = "ОНИ ПОЖЕНЯТСЯ?";
    buttonOne.textContent = "ДА, НО НЕ СРАЗУ";
    buttonTwo.textContent = "НИКОГДА";

    buttonOne.addEventListener('click', wedding);
    buttonTwo.addEventListener('click', never);
}

function wedding(){
    img.setAttribute('src' , 'https://import.cdn.thinkific.com/397660/cTx5fhR9T8e6GzwZlxHM_7.jpg');
    text.textContent = "ОНИ ПОЖЕНЯТСЯ И БУДУТ СЧАСТЛИВЫ,НО У НИХ НЕ БУДЕТ ДЕТЕЙ.";
    buttonOne.style= 'display:none';
    buttonTwo.style= 'display:none';
}

function never(){
    img.setAttribute('src' , 'https://import.cdn.thinkific.com/397660/ywphhE4Q8WJnqrW7Rn2f_6.jpg');
    text.textContent = "ОН ЕЕ БРОСИТ У АЛТАРЯ";
    buttonOne.style= 'display:none';
    buttonTwo.style= 'display:none';
}

function aidan(){
        img.setAttribute('src' , 'https://import.cdn.thinkific.com/397660/yZ3M5oi5TYqAjWkXIPbZ_2.jpg');
    text.textContent = "ОНИ БУДУТ СЧАСТЛИВЫ";
        buttonOne.textContent = "ДА";
    buttonTwo.textContent = "НЕТ";

        buttonOne.addEventListener('click', happy);
    buttonTwo.addEventListener('click', bad); 
}

function happy(){
        img.setAttribute('src' , 'https://import.cdn.thinkific.com/397660/V1EaW8joSqG8P907Ixzx_4.png');
    text.textContent = "ДА, У НИХ РОДИТСЯ РЕБЕНОК";
    buttonOne.style= 'display:none';
    buttonTwo.style= 'display:none';
}

function bad(){
        img.setAttribute('src' , 'https://import.cdn.thinkific.com/397660/RXg4OIwIQ8G8vJKp8GLf_3.jpg');
    text.textContent = "НЕТ, ОНИ РАЗОЙДУТСЯ ИЗ-ЗА ИЗМЕНЫ";
    buttonOne.style= 'display:none';
    buttonTwo.style= 'display:none';
}