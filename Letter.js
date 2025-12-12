let heart = document.querySelector('.heart');
let card = document.querySelector('.card');
let box = document.querySelector('#box');

heart.addEventListener('click', function () {

    // fade out the card
    card.style.opacity = "0";

    // play audio
    new Audio("qlx.mp3").play();

    // typing text
    let i = 0;
    let str = '写信真是一件温柔的事，细腻的小心思就藏在横竖撇捺之中，像是一只温顺的小兽<躲在情意绵绵的字里行间，被火燎封印起来，等着解封的那一刻窜出来，跳进启信人眼底的柔波里。<你一眨眼，<温驯的小鹿有跳动一下，<柔软的暖风有轻拂一下，<遥远的星星有闪烁一下，<我也有心动<却不止一下';
    let strp = '';

    function print() {
        if (str[i] === '<') {
            strp += "<br><br>";
            box.innerHTML = strp + "|";
        } else {
            strp += str[i];
            box.innerHTML = strp + "|";
        }
        i++;
    }

    // start typing after 5.5s
    setTimeout(() => {
        let printid = setInterval(() => {
            print();
            if (i === str.length) clearInterval(printid);
        }, 190);
    }, 5500);

    // background fade-in
    setTimeout(() => {
        box.style.opacity = 1;
    }, 1500);

});
