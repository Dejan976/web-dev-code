let maxCount = 5;
let total = 0 ;
console.log(maxCount);
console.log(total);
for (let currentNumber = 1; currentNumber <= maxCount; currentNumber++) {
    console.log("FOR count:", currentNumber);
    total = total + currentNumber;
}

console.log("FOR total:",total);

let countdown = 3;
while(countdown >= 0) {
    console.log("WHILE countdown:", countdown);
    countdown = countdown - 1;
}
console.log("WHILE finished!")

let tries = 0;
const limit = 2;
do{
    console.log("DO...WHILE try:", tries)
    tries++;
}while (tries < limit);
console.log("DO...WHILE done:", tries)


for (let n = 1; n <= 10; n++) {
    if (n % 2 === 0) {
        console.log(n);
    }
}