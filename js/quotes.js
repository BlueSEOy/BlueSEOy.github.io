const quotes = [
    {
        quote: "중요한 건 얼마나 세게 치느냐가 아니라, 맞고도 계속 나아가는 거야",
        author: "록키 발보아",
        img: "록키발보아.jpg",
    },
    {
        quote: "이미 선택은 했고 이제 선택의 이유를 이해해야 한다",
        author: "매트릭스",
        img: "매트릭스.jpg",
    },
    {
        quote: "나를 죽이지 못하는 고통은 나를 더 강하게 만든다",
        author: "니체",
        img: "니체.png",
    },
    {
        quote: "미래를 원한다면 증명하세요",
        author: "페이커",
        img: "페이커.jpg",
    },
    {
        quote: "아무리 빨리 이 새벽을 맞아도 어김없이 길에는 사람들이 있었다.\n남들이 아직 꿈 속을 헤맬거라 생각했지만\n언제나 그렇듯, 세상은 나보다 빠르다",
        author: "미생",
        img: "미생.png",
    },
]

const $quotes = document.querySelector(".quotes");
const $quote = document.querySelector("#quote");
const $author = document.querySelector("#author");
const $mainBackground = document.querySelector(".main-background");

const randomIndex = Math.floor(Math.random() * quotes.length);
const userName = localStorage.getItem(USERNAME_KEY);

const getQutoes = function() {
    $quotes.classList.remove(BLIND_CLASSNAME);
    $quote.innerText = quotes[randomIndex]["quote"];
    $author.innerText = `- ${quotes[randomIndex]["author"]} -`;    
    $mainBackground.style.backgroundImage = `url(img/${quotes[randomIndex]["img"]})`;
}


console.log(userName);
if (userName === null) {
    $quotes.classList.add(BLIND_CLASSNAME);
} else {    
    getQutoes();
}

