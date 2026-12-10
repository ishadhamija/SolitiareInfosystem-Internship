const red = document.querySelector("#red");
const yellow = document.querySelector("#yellow");
const green = document.querySelector("#green");

const btn = document.querySelector("#btn");
const start = document.querySelector("#start");
const stop = document.querySelector("#stop");

start.addEventListener("click", (event) => {
  setTimeout(() => {
    red.style.backgroundColor = "red";
    yellow.style.backgroundColor = "white";
    green.style.backgroundColor = "white";
  }, 2000);

  setTimeout(() => {
    red.style.backgroundColor = "white";
    yellow.style.backgroundColor = "yellow";
    green.style.backgroundColor = "white";
  }, 5000);

  setTimeout(() => {
    red.style.backgroundColor = "white";
    yellow.style.backgroundColor = "white";
    green.style.backgroundColor = "green";
  }, 10000);
});

stop.addEventListener('click' , (event) => {
    red.style.backgroundColor = "red"
    yellow.style.backgroundColor = "yellow"
    green.style.backgroundColor = "green"
})
