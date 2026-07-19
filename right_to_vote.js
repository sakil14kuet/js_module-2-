let age = 19;
const hasId = true;

if (age >= 18 && hasId) {
    console.log('you are selected for give vote');
}

// Using isLoggedIn and isAdmin, build a nested condition — if logged in and  admin,
//  print "Admin Dashboard"; if logged in but not admin, 
// print "User Dashboard"; if not logged in, print "Please Login".

const isLoggedIn = false;
const isAdmin = false;

if (isLoggedIn) {
    if (isAdmin) {
        console.log('Admin Dashboard');
    }
    else {
        console.log('User Dashboard');
    }
}
else {
    console.log('Please login');
}

let number = 3;

let message = number % 2 === 0 ? 'even': 'odd'
console.log(message)

let ageNum = 11.5;

let verdict = ageNum >= 12 ? 'adult' : 'minor'
console.log(verdict);

let price = 1010;
let decision = price > 1000 ? 'expensive' :'wanna buy it';
console.log(decision);

const hasPermission = false;
if (!hasPermission){
    console.log('access denied');
}

let isOnline = true;

let status = !isOnline ?'':'offline'
console.log(status);

const isMember = false;
let cartValue = 1000;

if (cartValue >= 1000){
    if(isMember){
        console.log('your bill',cartValue*0.8);
    }
    else{
        console.log('your bill',cartValue*0.9);
    }
}
else{
    console.log('No discount'+'purchase more');
}