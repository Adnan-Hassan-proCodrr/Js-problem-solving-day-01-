// welcome to question number 6

// here we have to print the Sum of Even numbers 1 to N

let N = prompt("enter  a number here :");

let sum = 0;

for (let i = 1; i <= N; i++) {
  if (i % 2 === 0) {
    sum = sum + i;
  }
}
console.log(`sum of Even Numbers 1 to ${N} is : ${sum}`);
