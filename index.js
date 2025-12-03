// 1

const value1 = 42, value2 = "Hello", value3 = null;

console.log(typeof value1, value2, value3);


// 2

const isLoggedIn = "";
const hasPremium = "Welcome";

console.log(Boolean(isLoggedIn));
console.log(Boolean(hasPremium));

if(isLoggedIn){
    console.log(isLoggedIn);
    
}else if(hasPremium){
    console.log(hasPremium)
}



// 3

const amountStr = "1250.75"

console.log(+amountStr)
console.log(parseInt(+amountStr))

// 4

const num = 10;

const text = "23"

console.log(num + (+text))

// 5

const ageNum = 30; 

const converting = 0

console.log(String(ageNum))


//  6

const str1 = "false";
const str2 = "";

console.log(Boolean(str1))
console.log(Boolean(str2))

// 7

const a = 0;
const b = false;

const s = a == b

console.log(s)

// 8

const x = "100";
const y = 100;

const u = x === y

console.log(u)

// 9

const strNum = "50";

console.log(+strNum);

// 10

const c = undefined;
const d = null;

console.log(c==d);
console.log(c===d);

// 11

const cartTotalStr = "125.50";
const isPromoEntered = true;

console.log(+cartTotalStr > 100 + isPromoEntered == true);

const cartTotalStr2 = "65";
const isPromoEntered2 = false;

console.log(+cartTotalStr2 > 50 + isPromoEntered2 == false);

// 12

const deadLineDays = 3;

if(deadLineDays > 0){
 console.log("Muddatga vaqt bor ");
}
 
const a12 = 0;

if(a12 == 0){
 console.log("Muddat tugagan yoki belgilanmagan ");
}
 
// 13

const userInput = "";

if(userInput == 0){
    console.log("Ilimos, maydoni toldiring");
}

// 14 

const input1 = 20;
const input2 = "10"

console.log(input1 - +input2);

const input11 = 20;
const input22 = "abc"

console.log(input11 - input22);

// 15

const tempInputStr = "25";
const tempInputStr2 = "Freezing";

console.log(+tempInputStr);
console.log(+tempInputStr2);



