// find the sum of First Natural number number

// natural number are positive numbers

// here we can add a condition for negative number && 0

let N = prompt("enter number here ;");
let sum = 0;
if (N == 0 || N < 0) {
  console.log("Only Natural NUmbers SORRYY!!!");
}
if (!N) {
  console.log("enter Number Pleaze!!!");
} else {
  for (let i = 1; i <= N; i++) {
    sum += i;
  }
  console.log(sum);
}
