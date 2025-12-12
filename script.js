const start = document.getElementById("start");
let Pause= document.getElementById("Pause");
let Break = document.getElementById("Break");
let pomodoro = document.getElementById("pomodoro");
let timer=document.getElementById("timer");


let timeLeft = 1500;
let interval;

const updateTimer = ()=> {
  const minutes = Math.floor(timeLeft/60);
  const seconds = timeLeft%60;
  
  timer.innerHTML = `${minutes.toString().padStart(2,"0")} 
  :
  ${seconds.toString().padStart(2,"0")}`;
};

const startTimer =()=>{
    interval = setInterval(()=>{
        timeLeft--;
        updateTimer();
        console.log("testing");

        if(timeLeft ===0){
            clearInterval(interval);
            alert("Time's up!");
            timeLeft=1500;
            updateTimer();
        }
    },1000);
};

const stopTimer =() => {
    clearInterval(interval);
};
const runTimer =()=>{
    
}

const pomodoroTimer =() => {
    clearInterval(interval);
    timeLeft = 1500;
    updateTimer();

}

start.addEventListener("click",startTimer);
Pause.addEventListener("click",stopTimer);

Break.addEventListener("click",pomodoroTimer);

