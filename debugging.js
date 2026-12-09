// IT103 - Week 15: Debugging Exercise
// Prepared by: Kent Adrian Palubon

// 1. FIXED INFINITE LOOP
let i = 1;

while (i <= 5) {
    console.log(i);
    i++; // Added increment to stop infinite loop
}

// 2. FIXED OFF-BY-ONE ERROR
const scores = [88, 62, 95, 74];

for (let j = 0; j < scores.length; j++) {
    console.log(scores[j]);
}