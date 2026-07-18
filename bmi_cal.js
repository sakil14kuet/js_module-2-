let bmi = 40;

if (bmi < 18.5) {
    console.log('underweight');
}
else if (bmi <= 24.9 && bmi >= 18.5) {
    console.log('Healthy weight');
}
else if (bmi <= 29.9 && bmi >= 25) {
    console.log('overweight')
}
else if (bmi <= 34.9 && bmi >= 30){
    console.log('obese class 1');
}
else if (bmi >= 35 && bmi <= 39.9){
    console.log('obese class 2');
}
else{
    console.log('obese class 3');
}
