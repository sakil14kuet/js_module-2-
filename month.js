let monthNumber = 1;
let check = 0;
if (monthNumber >= 3 && monthNumber <=5){
    console.log('Spring')
}
else if(monthNumber >=6 && monthNumber <=8){
    console.log('Summer');
    check = 1
}
else if(monthNumber >=6 && monthNumber <=11 && check !== 1){
    console.log('moonsoon');
}
else{
    console.log('winter');
}