for (let i = 0; i < 10; i++) {
    if (i > 5) {
        break;
    }
    console.log('value of i is = ', i)
}

console.log('decraesing order');

for (let i = 5; i >= 1; i--) {
    console.log(i);
}

console.log('multiplication table');

const num = 3;

for (let i = 1; i <= 10; i = i + 1) {
    console.log(num, '*', i, '=', i * num);
}

let c = 0;
while (c < 5){
    console.log(c);
    c++;
}