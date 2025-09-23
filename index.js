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

plus.addEventListener("click", function () {
  a = mainInput.innerHTML;
  topInput.innerHTML = a;
  mainInput.innerHTML = "";
  console.log(a);
  plusBtnClicked = true;
  minusBtnClicked = false;
  multipleBtnClicked = false;
  devideBtnClicked = false;
});

minus.addEventListener("click", function () {
  a = mainInput.innerHTML;
  topInput.innerHTML = a;
  mainInput.innerHTML = "";
  console.log(a);
  plusBtnClicked = false;
  minusBtnClicked = true;
  multipleBtnClicked = false;
  devideBtnClicked = false;
});

multiple.addEventListener("click", function () {
  a = mainInput.innerHTML;
  topInput.innerHTML = a;
  mainInput.innerHTML = "";
  console.log(a);
  plusBtnClicked = false;
  minusBtnClicked = false;
  multipleBtnClicked = true;
  devideBtnClicked = false;
});

devide.addEventListener("click", function () {
  a = mainInput.innerHTML;
  topInput.innerHTML = a;
  mainInput.innerHTML = "";
  console.log(a);
  plusBtnClicked = false;
  minusBtnClicked = false;
  multipleBtnClicked = false;
  devideBtnClicked = true;
});

equal.addEventListener("click", function () {
  b = mainInput.innerHTML;
  aNum = Number(a);
  bNum = Number(b);

  if (plusBtnClicked === true) {
    result = aNum + bNum;
    mainInput.innerHTML = result;
  } else if (minusBtnClicked === true) {
    result = aNum - bNum;
    mainInput.innerHTML = result;
  } else if (multipleBtnClicked === true) {
    result = aNum * bNum;
    mainInput.innerHTML = result;
  } else if (devideBtnClicked === true) {
    result = aNum / bNum;
    mainInput.innerHTML = result;
  }

  console.log(a);
  console.log(b);
  console.log(result);
});
