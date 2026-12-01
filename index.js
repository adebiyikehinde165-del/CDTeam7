// QUESTION 1: PERSONAL GREETING

function greetUser(name, age) {
    return `Hello ${name}, you are ${age} years old.`;
}

console.log("QUESTION 1: PERSONAL GREETING");
console.log(greetUser("Ada", 20));


// QUESTION 2: EVEN OR ODD

function checkEvenOrOdd(number) {
    return number % 2 === 0 ? "Even" : "Odd";
}

console.log("\nQUESTION 2: EVEN OR ODD");
console.log(checkEvenOrOdd(7));
console.log(checkEvenOrOdd(10));


// QUESTION 3: GRADE CHECKER

function calculateGrade(score) {
    if (typeof score !== "number" || isNaN(score))
        return "Invalid Score";

    if (score < 0 || score > 100)
        return "Invalid Score";

    if (score >= 70) return "A";
    if (score >= 60) return "B";
    if (score >= 50) return "C";
    if (score >= 45) return "D";
    if (score >= 40) return "E";

    return "F";
}

console.log("\nQUESTION 3: GRADE CHECKER");
console.log(calculateGrade(76));
console.log(calculateGrade(101));