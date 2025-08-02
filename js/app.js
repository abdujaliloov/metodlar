
// 1-masala
// Berilgan arrayga bitta qiymat qoвЂshing.
// Foydalanish: push()

//   function addToEnd(arr, value) {
//     arr.push(value);
//   }

//   let push = [10, 20 , 40 ]
//   addToEnd(push, 10)
//   console.log(push);


// 2-masala
// Arrayning oxirgi elementini olib tashlang.
// Foydalanish: pop()
// function removeLast(arr) {
//     arr.pop()
//   }
//   let number = [12, 13, 14, ]
//   removeLast(number)
//   console.log(number);


// 3-masala
// Array boshiga yangi element qoвЂshing.
// Foydalanish: unshift()
// function addToStart(arr, value) {
//     arr.unshift(value)
//   }

//   let mevalar = ["gilos", "olma", "qulupnay"]
//   addToStart(mevalar, "olcha")
//   console.log(mevalar);

// 4-masala
// Arrayning birinchi elementini olib tashlang.
// Foydalanish: shift()
// function removeFirst(arr) {
//     arr.shift()
//   }
//   let mevalar = ["gilos", "olcha", "olma", "qulupnay"]
//   removeFirst(mevalar)
//   console.log(mevalar);

// 5-masala
// Stringdagi boвЂsh joylarni olib tashlang.
// Foydalanish: trim()
// function cleanString(str) {
//    return str.trim()
//   }
//   let word = "xayir Maktab  salom  Universitet.  "
//   cleanString(word)
//   console.log(word);

// 6-masala
// Berilgan string katta harflarga oвЂtkazilsin.
// Foydalanish: toUpperCase()
// function shout(str) {
//     return str.toUpperCase()
//   }

//   let name = "abdulloh"
//   name = shout(name)
//   console.log(name);

// 7-masala
// Massivda qiymat bor-yoвЂqligini tekshiring.
// Foydalanish: includes()
// function hasValue(arr, value) {
//   return arr.includes(value)
//   }

//   let sonlar = [5, 4, 3, 2, 1]
//   console.log(hasValue(sonlar, 3));
//   console.log(hasValue (sonlar, 9));

// 8-masala
// Berilgan soвЂz "a" harfi bilan boshlanishini tekshiring.
// Foydalanish: startsWith()
// function startsWithA(str) {
//     return str.startsWith('a')
// }

// console.log(startsWithA("anor"));
// console.log(startsWithA("anor"));
// console.log(startsWithA("nok"))


// 9-masala
// Berilgan array ichida "apple" borligini aniqlang.
// Foydalanish: includes()
// function containsApple(arr) {
//     return arr.includes("apple")
//   }

//   let mevalar = ["nok", "apple", "orenge", "cherry"]
//   let mevalar2 = ["nok",  "orenge", "cherry"]
//   let mevalar3 = ["nok",  "orenge", "cherry" ,"apple"]


//   console.log(containsApple(mevalar));
//   console.log(containsApple(mevalar2));
//   console.log(containsApple(mevalar3));


// 10-masala
// Object ichidagi barcha kalitlarni arrayga aylantiring.
// Foydalanish: Object.keys()
// function getKeys(obj) {
//    return Object.keys(obj)
//   }

//   let students = { 
//     name: "Abdulloh", 
//     age: 18, 
//     group: 43,
//   }

//   console.log(getKeys(students));

// 11-masala
// Object ichidagi barcha qiymatlarni arrayga oвЂtkazing.
// Foydalanish: Object.values()
// function getValues(obj) {
//     return Object.values(obj)
//   }

//     let students = { 
//     name: "Abdulloh", 
//     age: 18, 
//     group: 43,
//   }

//   console.log(getValues(students));


// 12-masala
// String ichidagi barcha boвЂsh joylarni olib tashlang.
// Foydalanish: replaceAll(" ", "")
// function removeSpaces(str) {
//    return str.replaceAll(" ", "")
//   }

//   let str = "ertalabdan salom"

//   console.log(removeSpaces(str));


  // 13-masala
// Arrayning teskari koвЂrinishini qaytaring.
// Foydalanish: reverse()
// function reverseArray(arr) {
//     return arr.reverse()
//   }

// let word = [2, 3, 4, 5, 6, ]

// console.log(reverseArray(word));

// 14-masala
// Object.entries orqali objectni key-value arrayga aylantiring.
// Foydalanish: Object.entries()
// function objectToEntries(obj) {
//     return Object.entries(obj) 
//   }

//   let user = {
//     name: "Gunafsha",
//     age:  89,
//     work: "pensiyada"
    
//   }

//   console.log(objectToEntries(user));

// ================================
//         QIYIN MASALALAR (7 ta)
// ================================

// 15-masala
// Object ichida "admin" degan key bormi?
// Foydalanish: hasOwnProperty()
// function hasAdmin(obj) {
//     return obj.hasOwnProperty("admin")
//   }

//   let user1 = {
//     age: 18,
//     admin: 54,
//     name: "ajigh"
//   }
// let user2 = {
//     age: 18,
//     woork: "ishsiz",
//     name: "ajigh"
// }
// console.log(hasAdmin(user1));
// console.log(hasAdmin(user2));

// 16-masala
// Stringning oxirgi 3 ta harfini ajrating.
// Foydalanish: slice()
// function lastThree(str) {
//     return str.slice(-3)

//   }

//   let str = "salom dunyoooo"

//   console.log(lastThree(str));



// 19-masala
// Massivda oxirgi boвЂlib qayerda "banana" turganini toping.
// Foydalanish: lastIndexOf()
// function lastBananaIndex(arr) {
//     return arr.lastIndexOf("banana") 
//   }

//   let a = ["olma", "nok","banana", "gilos"]

//   console.log(lastBananaIndex(a,a[-1]));

// 20-masala
// Massivda 2-dan 5-gacha boвЂlgan elementlarni kesib oling.
// Foydalanish: slice()
// function sliceMiddle(arr) {
//     return arr.slice(2, 5)
//   }

//   let work = ["s", "b", "f", "r", "g", "t", " t", "r"]

//   console.log(sliceMiddle(work));

// 21-masala
// String ichida "javascript" soвЂzini "JS" bilan almashtiring.
// Foydalanish: replaceAll()
// function shortenJS(str) {
//     return str.replaceAll(str, "js")
//   }

//   let str = "javascript"

//   console.log(shortenJS(str));