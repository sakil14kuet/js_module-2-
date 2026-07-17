if ("5" === 5) {
    console.log('true')
}
else {
    console.log('false')
}

const isRaining = false;

if (isRaining) {
    console.log('take an umbrella');

}

else {
    console.log('take sunscreen');
}

console.log('*********************')
console.log('                   ')

let number = -2;

if (number > 0) {
    console.log('psitive');

}
else {
    console.log('negative');
}

console.log('*********************')
console.log('                   ')

let year = 2300;
for (; year <= 2400; year = year + 4) {

    if (year % 4 === 0 && year % 100 !== 0) {
        console.log(year, ' = leap year\n');
    }
    else if (year % 100 === 0 && year % 400 === 0) {
        console.log(year, '=leap year\n');
    }
    else{
        console.log(year,' = not leap year');
    }

}