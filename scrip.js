const slide = document.querySelector("#slide");

let count = 0;
function slideShow() {
    count++;
    slide.src = `./img/a${count}.png`
    if (count == 6) {
        count = 0;
    }
}
setInterval(slideShow, 2000);



