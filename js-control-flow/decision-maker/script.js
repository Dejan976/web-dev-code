const score = 85;
console.log("score", score);
if(score >= 70) {
    console.log("passed");
}else if(score >= 90){
console.log("Excelent");
}else{
    console.log("Keep practicing");
}
const between70and100 = score >= 70 && score <= 100;
console.log(between70and100);
const veryLowHigh = score <= 50 || score >= 95;
console.log(veryLowHigh);
const label = score >= 90 ? "Top student" : "Student";
console.log("Ternary label:", label);