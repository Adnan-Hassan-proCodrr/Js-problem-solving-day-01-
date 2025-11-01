// welcome to question Number 4

// here we have find or print the Product (Factorial )of N 


let result = 1n;

let N = prompt("enter Number :");


for(let i =1;i<=N;i++){

    // result = result * i;
    result *= BigInt(i);
}
console.log(result);