
let num = 15;

if (num > 0) {
    console.log("Positive Number");
}
else if (num < 0) {
    console.log("Negative Number");
}
else {
    console.log("Zero");
}

// Even or Odd
if (num !== 0) {
    if (num % 2 == 0) {
        console.log("Even Number");
    }
    else {
        console.log("Odd Number");
    }
}

if (num % 3 == 0 && num % 5 == 0) {
    console.log("Divisible by 3 and 5");
}
else {
    console.log("Not Divisible by 3 and 5");
}

if (num >= 10 && num <= 99 || num <= -10 && num >= -99) {
    console.log("Two Digit Number");
}
else if (num >= 100 && num <= 999 || num <= -100 && num >= -999) {
    console.log("Three Digit Number");
}
else {
    console.log("Other Number");
}
