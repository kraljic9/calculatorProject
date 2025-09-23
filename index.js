// Input and buttons
let topInput = document.querySelector(".top-input");
let mainInput = document.querySelector(".main-input");
let buttons = document.querySelectorAll(".btn");

// Operations
let plus = document.querySelector("#plus");
let minus = document.querySelector("#minus");
let multiple = document.querySelector("#multiple");
let devide = document.querySelector("#devide");
let equal = document.querySelector(".equal");
let clear = document.querySelector(".clear");

// Operator booleans
let plusBtnClicked = false;
let minusBtnClicked = false;
let multipleBtnClicked = false;
let devideBtnClicked = false;

// Symbols
let a;
let b;
let result;

console.log(buttons);

buttons.forEach((button) => {
  button.addEventListener("click", function () {
    if (button.classList.contains("number")) {
      mainInput.value += button.value;
      mainInput.innerHTML += button.innerHTML;
      console.log(button);
    }
  });
});

clear.addEventListener("click", function () {
  mainInput.value = "";
  mainInput.innerHTML = "";
  a = 0;
  b = 0;
  result = 0;
});
