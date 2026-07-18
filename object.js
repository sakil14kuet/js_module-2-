// const human = {
//     name: 'sakil',
//     age: 29,
//     eyeColor: 'blue',
//     Gender: 'male'

// }

// console.log(human.name);
// human.name = 'bhuiya'
// console.log(human['name']);

// let txt = human;
// console.log( typeof human);

// const team = [12, 10, 15, 20];
// let c = 0;

// for (let i = 0; team[i] !== undefined; i++) {
//     c++;
// }
// console.log('length is ', c);

let rating = [1, 2, 3, 4, 5, 6];

rating.push(7);

console.log(rating);

rating.pop();

console.log(rating);

let popElement = rating.pop();

console.log(popElement);

console.log('shifying and unshifting element');
console.log(rating);
let shiftedElement = rating.shift();
console.log(shiftedElement);
console.log(rating);

rating.unshift(0);
rating.unshift(1);
console.log(rating);



