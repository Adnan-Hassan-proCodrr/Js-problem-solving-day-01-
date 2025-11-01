// ==========================
// Q1: Print numbers from 1 to N ✅
// ==========================
let q1Btn = document.querySelector("#q1Button");
let q1 = document.querySelector("#input1");
let output1 = document.querySelector(".output1");
let N1;

q1.addEventListener("change", (e) => {
  N1 = e.target.value;
});

q1Btn.addEventListener("click", () => {
  output1.innerHTML = "";
  for (let i = 1; i <= N1; i++) {
    output1.innerHTML += i + " ";
  }
});


// ==========================
// Q2: Print numbers from N to 1 (without changing loop condition) ✅
// ==========================
let q2Btn = document.querySelector("#q2Button");
let q2 = document.querySelector("#input2");
let output2 = document.querySelector(".output2");
let N2;

q2.addEventListener("change", (e) => {
  N2 = e.target.value;
});

q2Btn.addEventListener("click", () => {
  output2.innerHTML = "";
  for (let i = 1; i <= N2; i++) {
    output2.innerHTML += (N2 - i + 1) + " ";
  }
});


// ==========================
// Q3: Print all even numbers from 1 to N ✅
// ==========================
let q3Btn = document.querySelector("#q3Button");
let q3 = document.querySelector("#input3");
let output3 = document.querySelector(".output3");
let N3;

q3.addEventListener("change", (e) => {
  N3 = e.target.value;
});

q3Btn.addEventListener("click", () => {
  output3.innerHTML = "";
  for (let i = 1; i <= N3; i++) {
    if (i % 2 === 0) {
      output3.innerHTML += i + " ";
    }
  }
});


// ==========================
// Q4: Find / Print the Product (Factorial) of N ✅
// ==========================
let q4Btn = document.querySelector("#q4Button");
let q4 = document.querySelector("#input4");
let output4 = document.querySelector(".output4");
let N4;

q4.addEventListener("change", (e) => {
  N4 = e.target.value;
});

q4Btn.addEventListener("click", () => {
  output4.innerHTML = "";
  let fact = 1;
  for (let i = 1; i <= N4; i++) {
    fact *= i;
  }
  output4.innerHTML = `Factorial (Product) of ${N4} = ${fact}`;
});


// ==========================
// Q5: Find the SUM of First N Natural Numbers ✅
// ==========================
let q5Btn = document.querySelector("#q5Button");
let q5 = document.querySelector("#input5");
let output5 = document.querySelector(".output5");
let N5;

q5.addEventListener("change", (e) => {
  N5 = e.target.value;
});

q5Btn.addEventListener("click", () => {
  output5.innerHTML = "";
  let sum = 0;
  for (let i = 1; i <= N5; i++) {
    sum += i;
  }
  output5.innerHTML = `Sum of first ${N5} natural numbers = ${sum}`;
});


// ==========================
// Q6: Print the SUM of Even Numbers from 1 to N ✅
// ==========================
let q6Btn = document.querySelector("#q6Button");
let q6 = document.querySelector("#input6");
let output6 = document.querySelector(".output6");
let N6;

q6.addEventListener("change", (e) => {
  N6 = e.target.value;
});

q6Btn.addEventListener("click", () => {
  output6.innerHTML = "";
  let evenSum = 0;
  for (let i = 1; i <= N6; i++) {
    if (i % 2 === 0) {
      evenSum += i;
    }
  }
  output6.innerHTML = `Sum of even numbers from 1 to ${N6} = ${evenSum}`;
});


// ==========================
// Q7: Print the Square of Numbers from 1 to N ✅
// ==========================
let q7Btn = document.querySelector("#q7Button");
let q7 = document.querySelector("#input7");
let output7 = document.querySelector(".output7");
let N7;

q7.addEventListener("change", (e) => {
  N7 = e.target.value;
});

q7Btn.addEventListener("click", () => {
  output7.innerHTML = "";
  for (let i = 1; i <= N7; i++) {
    output7.innerHTML += `${i}² = ${i * i}<br>`;
  }
});
