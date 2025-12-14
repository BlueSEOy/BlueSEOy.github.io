const $loginForm = document.querySelector("#login-form");
const $loginFormInput = document.querySelector("#login-form__input");
const $loginName = document.querySelector("#login-form__input > #name");
const $loginSubmit = document.querySelector("#login-form__input > #submit");
const $mainTitle = document.querySelector("#login-form > h1");
const $subTitle = document.querySelector("#top_banner > h3");

const BLIND_CLASSNAME = "blind";
const USERNAME_KEY = "username";

let savedName = localStorage.getItem(USERNAME_KEY);

const greetingHanlder = function(event) {
    event.preventDefault();
    savedName = $loginName.value;
    localStorage.setItem(USERNAME_KEY, savedName);    
    $loginForm.classList.add(BLIND_CLASSNAME);
    $mainTitle.classList.add(BLIND_CLASSNAME);
    paintSubtitle();
    getQutoes();
    getChecklist();
}

const paintSubtitle = function() {
    let userName = localStorage.getItem(USERNAME_KEY);
    $subTitle.classList.remove(BLIND_CLASSNAME);
    $subTitle.innerText = `${userName}\n${$subTitle.innerText}`
}

if (savedName === null) {
    $loginForm.classList.remove(BLIND_CLASSNAME);
    $loginForm.addEventListener("submit", greetingHanlder);
} else {
    $loginForm.classList.add(BLIND_CLASSNAME);
    $mainTitle.classList.add(BLIND_CLASSNAME);    
    paintSubtitle();
}