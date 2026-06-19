const answer1 = "4";
const answer2 = "let";
const answer3 = true;
console.log(answer1);
console.log(answer2);
console.log(answer3);
const correct1 = "4";
const correct2 = "let";
const correct3 = true;
const isQ1Correct = answer1 === correct1;
const isQ2Correct = answer2 === correct2;
const isQ3Correct = answer3 === correct3;
const isQ2Wrong = answer2 !== correct2;
console.log(isQ1Correct);
console.log(isQ2Correct);
console.log(isQ3Correct);
console.log(isQ2Wrong);
const score = 0;
if (isQ1Correct) {
    score + 1;
}
if (isQ2Correct) {
    score + 1;
}
if (isQ3Correct) {
    score + 1;
}
console.log(score);
const hasAtLeastOne = score > 0;
const isPerfeceScore = score < 3;
const passedAll = isQ1Correct && isQ2Correct && isQ3Correct;
const passedAtLeastOne = isQ1Correct || isQ2Correct || isQ3Correct;
console.log(passedAll);
console.log(passedAtLeastOne);
if (passedAll ===true){
    console.log('Perfect score!')
} 
else if (passedAtLeastOne === true) {
    console.log('Some correct answers');
}
 else{
    console.log('Try again');
}