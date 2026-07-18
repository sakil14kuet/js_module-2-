let numbers = [];

for (let i = 0, j = 1; i < 10, j <= 9; i++, j++) {
    numbers[i] = j;
}
console.log(numbers);

let reverseArray = [];

let i = numbers.length - 1;
let j = 0;

while(j < numbers.length){
    reverseArray[j] = numbers[i];
    j++;
    i--;
}

console.log(reverseArray);