// 5. Sum of odd numbers between 1 and 10
let sumOdd = 0;

for(let i = 1; i <= 10; i++) {
    if(i % 2 !== 0) {
        sumOdd += i;
    }
}

console.log("Sum of odd numbers =", sumOdd);