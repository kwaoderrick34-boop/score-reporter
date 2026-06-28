const scores = [85, 42, 73, 90, 55, 60];
let passed = 0;
let grade = "";
let highest = 0;

for (let i = 0; i < scores.length; i++) {
    if (scores[i] > highest) {
        highest = scores[i];
    }
    if (scores[i]<= 0 || scores [i] > 100) {continue;}
    switch (true) {
    case (scores[i] >= 80):
        grade = "A";
        passed++;
        break;
        case (scores[i] >= 70):
            grade = "B";
            passed++;
            break;
        case (scores[i] >= 60):
            grade = "C";
            passed++;
            break;
        default:
            grade = "failed";
    }
    console.log(`score: ${scores[i]}, grade: ${grade}`);
    }
const failed = scores.length - passed;
console.log(`Number of students passed: ${passed}`);
console.log(`Number of students failed: ${failed}`);
console.log(`Highest score: ${highest}`);