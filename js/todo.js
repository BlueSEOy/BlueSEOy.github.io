const $checklist = document.querySelector("#checklist");

const $todayForm = document.querySelector("#today form#wokr-form");
const $todayWorkName = document.querySelector("#today input#name");
const $todayWorkSubmit = document.querySelector("#today input#submit");
const $todayWorkUl = document.querySelector("#today ul");
const $weekForm = document.querySelector("#week form#wokr-form");
const $weekWorkName = document.querySelector("#week input#name");
const $weekWorkSubmit = document.querySelector("#week input#submit");
const $weekWorkUl = document.querySelector("#week ul");

const TODAY_WORK_KEY = "today_work";
const WEEK_WORK_KEY = "week_work";

let todayDos = [];
let weekDos = [];

const saveTodayWork = function() {
    localStorage.setItem(TODAY_WORK_KEY, JSON.stringify(todayDos));
}

const saveWeekWork = function() {
    localStorage.setItem(WEEK_WORK_KEY, JSON.stringify(weekDos));
}

const deleteTodayWork = function(event) {
    const li = event.target.parentElement;
    li.remove();
    todayDos = todayDos.filter((todayDo) => todayDo.id !== parseInt(li.id));
    saveTodayWork();
}

const deleteWeekWork = function(event) {
    const li = event.target.parentElement;
    li.remove();
    weekDos = weekDos.filter((weekDo) => weekDo.id !== parseInt(li.id));
    saveWeekWork();
}

const paintTodayWork = function(newToDo) {
    const li = document.createElement("li");
    li.id = newToDo.id;
    const span = document.createElement("span");
    span.innerText = newToDo.text;
    const closeBtn = document.createElement("button");
    closeBtn.innerText = "❌"
    closeBtn.addEventListener("click", deleteTodayWork);
    closeBtn.classList.add("close_btn");
    li.appendChild(span);
    li.appendChild(closeBtn);
    $todayWorkUl.appendChild(li);
}

const paintWeekWork = function(newToDo) {
    const li = document.createElement("li");
    li.id = newToDo.id;
    const span = document.createElement("span");
    span.innerText = newToDo.text;
    const closeBtn = document.createElement("button");
    closeBtn.innerText = "❌"
    closeBtn.addEventListener("click", deleteWeekWork);
    closeBtn.classList.add("close_btn");
    li.appendChild(span);
    li.appendChild(closeBtn);
    $weekWorkUl.appendChild(li);
}

const addTodayWorkHandler = function(event) {
    event.preventDefault();
    const newTodayWork = $todayWorkName.value;
    $todayWorkName.value = "";
    const newWorkObj = {
        text: newTodayWork,
        id: Date.now(),
    };
    todayDos.push(newWorkObj);    
    paintTodayWork(newWorkObj);
    saveTodayWork();
}

const addWeekWorkHandler = function(event) {
    event.preventDefault();
    const newWeekWork = $weekWorkName.value;
    $weekWorkName.value = "";
    const newWorkObj = {
        text: newWeekWork,
        id: Date.now(),
    }
    weekDos.push(newWorkObj);
    paintWeekWork(newWorkObj);
    saveWeekWork();
}

const getChecklist = function() {
    $checklist.classList.remove(BLIND_CLASSNAME);
    $weekForm.addEventListener("submit", addWeekWorkHandler);
    $todayForm.addEventListener("submit", addTodayWorkHandler);

    const savedTodayWorkDos = localStorage.getItem(TODAY_WORK_KEY);
    if (savedTodayWorkDos !== null) {
        let parsedDos = JSON.parse(savedTodayWorkDos);
        todayDos = parsedDos
        parsedDos.forEach(paintTodayWork);
    }

    const savedWeekWorkDos = localStorage.getItem(WEEK_WORK_KEY);
    if (savedWeekWorkDos !== null) {
        let parsedDos = JSON.parse(savedWeekWorkDos);
        weekDos = parsedDos
        weekDos.forEach(paintWeekWork);
    }
}

if (userName === null) {
    $checklist.classList.add(BLIND_CLASSNAME);
} else {
    getChecklist();
}
