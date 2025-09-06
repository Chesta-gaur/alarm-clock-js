const currentTime = document.getElementById("time");
const control = document.querySelector(".controls");
const selectMenu = document.querySelectorAll("select");
const Btn1 = document.getElementById("setAlarm");

let alarmTime,
  isAlarmSet = false;
let ringtone = new Audio("./audio/digital-alarm-clock-sound.wav");

for (let i = 12; i > 0; i--) {
  i = i < 10 ? "0" + i : i;
  let option = `<option value="${i}">${i}</option>`;
  selectMenu[0].firstElementChild.insertAdjacentHTML("afterend", option);
}
for (let i = 59; i >= 0; i--) {
  i = i < 10 ? "0" + i : i;
  let option = `<option value="${i}">${i}</option>`;
  selectMenu[1].firstElementChild.insertAdjacentHTML("afterend", option);
}
for (let i = 2; i > 0; i--) {
  let timezone = i == 1 ? "AM" : "PM";
  let option = `<option value="${timezone}">${timezone}</option>`;
  selectMenu[2].firstElementChild.insertAdjacentHTML("afterend", option);
}

// set time
function digitalClock() {
  let date = new Date(),
    h = date.getHours(),
    m = date.getMinutes(),
    s = date.getSeconds(),
    timezone = "AM";

  if (h > 12) {
    h = h - 12;
    timezone = "PM";
  }
  //if hour value is 0, set this value to 12
  h = h == 0 ? (h = 12) : h;

  //adding 0 before hour, minutes, seconds if their value is less than 10
  h = h < 10 ? "0" + h : h;
  m = m < 10 ? "0" + m : m;
  s = s < 10 ? "0" + s : s;

  currentTime.innerText = `${h}:${m}:${s} ${timezone}`;
  if (alarmTime == `${h}:${m} ${timezone}`) {
    ringtone.play();
    ringtone.loop = true;
  }
}

digitalClock();
setInterval(() => {
  digitalClock();
}, 1000);

function setAlarm() {
  if (isAlarmSet) {
    //if isAlarmSet is true
    alarmTime = ""; //clear the value of alarmTime
    ringtone.pause(); //pause the ringtone
    control.classList.remove("disable");
    Btn1.innerText = "Set Alarm";
    return (isAlarmSet = false); //return isAlarmSet value to false
  }
  let alarm = `${selectMenu[0].value}:${selectMenu[1].value} ${selectMenu[2].value}`;
  if (
    alarm.includes("Hour") ||
    alarm.includes("Minute") ||
    alarm.includes("AM/PM")
  ) {
    alert("Please select a valid time to set Alarm!");
  }
  isAlarmSet = true;
  alarmTime = alarm;
  control.classList.add("disable");
  Btn1.innerText = "Remove Alarm";
}
Btn1.addEventListener("click", setAlarm);
