const $clock = document.querySelector("div#clock");

const getTimeHandler = function() {
    let now_date = new Date();
    let time = String(now_date.getHours()).padStart(2,"0");
    let minute = String(now_date.getMinutes()).padStart(2,"0");
    let second = String(now_date.getSeconds()).padStart(2,"0");
    $clock.innerText = `${time}:${minute}:${second}`;
}

getTimeHandler();
setInterval(getTimeHandler, 1000);