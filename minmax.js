const numbers = Array.from({ length: 10 }, () => Math.floor(Math.random() * 100));

console.log("Numbers:", numbers);

let min = numbers[0];
let max = numbers[0];
let minIndex = 0;
let maxIndex = 0;

numbers.forEach((num, index) => {
    if (num < min) {
        min = num;
        minIndex = index;
    }
    if (num > max) {
        max = num;
        maxIndex = index;
    }
});

console.log(`Min: ${min} at index ${minIndex}`);
console.log(`Max: ${max} at index ${maxIndex}`);