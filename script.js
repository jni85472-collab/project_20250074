const examDate = new Date("2026-11-12 08:40:00");

function updateCountdown(){

    const now = new Date();
    const gap = examDate - now;

    const days = Math.floor(gap / (1000*60*60*24));

    const hours = Math.floor(
        (gap%(1000*60*60*24))
        /(1000*60*60)
    );

    const minutes = Math.floor(
        (gap%(1000*60*60))
        /(1000*60)
    );

    const seconds = Math.floor(
        (gap%(1000*60))
        /1000
    );

    document.getElementById("countdown").innerHTML =
        `${days}일 ${hours}시간 ${minutes}분 ${seconds}초`;
}

setInterval(updateCountdown,1000);

const quotes = [
"오늘 걷지 않으면 내일은 뛰어야 한다.",
"포기하지 않는 사람이 결국 이긴다.",
"지금의 노력이 미래를 만든다.",
"성공은 매일의 작은 반복이다.",
"끝까지 버틴 사람이 웃는다."
];

const quoteElement =
document.getElementById("quote");

if (quoteElement) {
    quoteElement.innerText =
    quotes[Math.floor(Math.random() * quotes.length)];
}

function addTodo(){

    const input =
    document.getElementById("todoInput");

    const li =
    document.createElement("li");

    li.innerHTML =
    `<input type="checkbox"> ${input.value}`;

    document
    .getElementById("todoList")
    .appendChild(li);

    input.value="";
}

function saveDiary(){

    const diary =
    document.getElementById("diary").value;

    localStorage.setItem("diary", diary);

    alert("저장 완료!");
}

window.onload = () => {

    updateCountdown();

    const diaryBox =
document.getElementById("diary");

if(diaryBox){

    const saved =
    localStorage.getItem("diary");

    if(saved){
        diaryBox.value = saved;
    }
}
}