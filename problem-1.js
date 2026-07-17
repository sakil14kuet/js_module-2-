let price1, price2;

price1 = 100;
price2 = "100";

/**
 * when you use == , program uses type conversion
 * when === uses ,value's type and quantity same
 * */

if (price1 === price2) {
    console.log('two prices are  equal')
}

else {
    console.log('not equal');
}


