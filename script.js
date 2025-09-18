// ==================================================================================================

// Task-1

// function acceptUserName(name) {
//     return `Salam, ${name}! Siz indi aktivsiniz`
// }

// const user1 = acceptUserName("Nicat")
// const user2 = acceptUserName("Aysel")
// const user3 = acceptUserName("John Doe")

// console.log(user1);
// console.log(user2);
// console.log(user3);


// ==================================================================================================

// Task-2

// function acceptTheHighest(n1, n2, n3) {
//     if (n1 > n2 && n1 > n3) {
//         return n1
//     }else if (n2 > n1 && n2 > n3) {
//         return n2
//     } else if(n3 > n1 && n3 > n2) {
//         return n3
//     }else if ((n1 === n2) > n3) {
//         return n1
//     } else if ((n1 === n2) < n3) {
//         return n3
//     } else if ((n1 === n3) > n2) {
//         return n1
//     }
//     else if ((n1 === n3) < n2) {
//         return n2
//     }
//     else if ((n2 === n3) > n1) {
//         return n3
//     }
//     else if ((n2 === n3) < n1) {
//         return n1
//     }
//     else if ((n2 === n1) < n3) {
//         return n3
//     }
//     else if ((n2 === n1) > n3) {
//         return n2
//     }
//      else {
//         return "Hamsı eynidi"
//     }
// }

// console.log(acceptTheHighest(2, 2, 1));

// ==================================================================================================

// Task-3

// function totalDepositInRubles(dollar, ruble, rate=75) {
//     const totalRubles = ruble + (dollar * rate)
//     return `Bütün depozitdər üzrə məbləğ: ${totalRubles} rubl`
// }

// console.log(totalDepositInRubles(500, 100))

// ==================================================================================================

// Task-4

// function acceptTheLowest(n1, n2) {
//     const lowest = Math.min(n1, n2)
//     return `Daxil etdiyiniz en kicik reqem: ${lowest}`
// } 

// const user1 = acceptTheLowest(5,6);
// const user2 = acceptTheLowest(56, 18);

// console.log(user1);
// console.log(user2);


// ==================================================================================================

// Task-5

// function calculator(a, operator, b) {
//     switch(operator) {
//         case "+":
//             return a + b
//         case "-":
//             return a - b
//         case "*":
//             return a * b
//         case "/":
//             return Math.floor(a / b)
//         default: 
//             return "Daxil etdiyiniz operator tapilmadi"
//     }
// }

// const user1 = calculator(5, "+", 6)
// const user2 = calculator(15, "-", 7)
// const user3 = calculator(5, "*", 6)
// const user4 = calculator(9, "/", 3)

// console.log(user1, user2, user3, user4);

// ==================================================================================================

// Task-6

// function isLucky(ticket) {
//     const str = ticket.toString()

//     if (str.length !== 6) return false;

//     let sumFirst = 0
//     let sumSecond = 0

//     for(let i = 0; i <3; i++){
//         sumFirst += Number(str[i])
//     }

//     for (let i = 3; i<6; i++) {
//         sumSecond += Number(str[i])
//     }

//     return sumFirst === sumSecond
// }

// const user1 = isLucky(234801)
// const user2 = isLucky(564120)


// console.log(user1);
// console.log(user2);


// ==================================================================================================

// Task-7

// function isEven(n1){
//     if (n1 % 2 ===0) {
//         return true;
//     }else {
//         return false
//     }
// }

// console.log(isEven(6));


// ==================================================================================================

// Task-8

// function wordCounter(word) {
//     const str = word.toString();

//     return String(str.length)
// }

// console.log(wordCounter("hello"));

// ==================================================================================================

// Task-9

// function factorial(num) {
//     let result = 1;
//     for(let i = 1; i <= num; i++) {
//         result *= i
//     }
//     return result
// }

// console.log(factorial(3));

// ==================================================================================================

// Task-10

// function numChecker(n1) {
//     if (n1 > 0) {
//         return `Daxil etdiyin ədəd ${n1} müsbət əddədi`
//     } else if (n1 === 0) {
//         return `Daxil etdiyin ədəd 0-a beraberdir`
//     } else {
//         return `Daxil etdiyin ədəd ${n1} menfi əddədi`
//     }
// }

// console.log(numChecker(5));
// console.log(numChecker(-4));
// console.log(numChecker(0));
