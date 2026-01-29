/////// PRACTICE TASK ///////
// TASK 1 //
const colors = {
    red: "#ff0000",
    green: "#00ff00",
    blue: "#0000ff",
    "golden rod": '#daa520'
};
// console.log(colors["golden rod"]);

// TASK 2 //
const car = {
    make: "Toyota",
    model: "Corolla",
    year: 2020
};
car['passenger capacity'] = 5;
// console.log(car);

// TASK 3 //
const student = {
    name: "Hamim Sakep",
    id: 5421,
    physics: {
        subject: "HSC Physics",
        author: "Shahjahan Tapan",
        marks: 30
    }
};
// console.log(student.physics.marks);

// TASK 4 //
let student4 = {
    name: 'Ariana Grande',
    age: 21,
    city: 'Gaibandha',
    isStudent: true
};
// console.log(Object.keys(student4).length);

// TASK 5 //
const person = {
  name: 'John Doe',
  age: 25,
  city: 'Example City',
  isStudent: true
};

for (let keysT5 in person) {
  console.log('key: ' + keysT5 + ' |' + ' type: ' + typeof(person[keysT5]));
}

// /////// STRING PRACTICE ///////
// // PRACTICE 1 //
// const lngth = 'practice one';
// console.log(lngth.length);

// // PRACTICE 2 //
// const nam = 'Alfaz';
// console.log(nam[0]);
// console.log(nam[4]);

// // PRACTICE 3 //
// const msg = 'hello world';
// console.log(msg.toUpperCase());

// // PRACTICE 4 //
// const city = 'DHAKA';
// console.log(city.toLowerCase());

// // PRACTICE 5 //
// const sentence = 'I love JavaScript';
// console.log(sentence.includes('love'));

// // PRACTICE 6 //
//   const prog = 'programming';
//   console.log(prog.indexOf('m'));

// // PRACTICE 7 //
// const dev = 'developer';
// console.log(dev.charAt(5));

// // PRACTICE 8 //
// const java = 'JavaScript';
// console.log(java.slice(4));

// // PRACTICE 9 //
// const java2 = 'JavaScript';
// console.log(java2.slice(-6)); 

// // PRACTICE 10 //
// const line = 'I love JS';
// console.log(line.replace('JS', 'JavaScript'));

// // PRACTICE 11 //
// const alphabet = 'a,b,c,d';
// console.log(alphabet.split(','));

// // PRACTICE 12 //
// const nam12 = '     Alfaz  ';
// console.log(nam12.trim());

// // PRACTICE 13 //
// let word13 = 'hello';
// console.log(word13.split('').reverse().join(''));

// // PRACTICE 14 //
// let vowel = 'happy';
// console.log(vowel.includes('a') || vowel.includes('e') || vowel.includes('i') || vowel.includes('o') || vowel.includes('u'));

// // PRACTICE 15 //
// let words = 'I love learning JavaScript';
// let totalWord = words.split(' ');
// console.log(totalWord.length);

// // PRACTICE 16 //
// let nam16 = 'Alfaz';
// let frstLetter = nam16[0].toUpperCase()  + nam16.slice(1);
// console.log(frstLetter);


// /////// OBJECT PRACTICE ///////
// // PRACTICE 1 //
// let person = {
//   name: 'Alfaz',
//   age: 22,
//   city: 'Khulna'
// }

// person.age = 21;
// person.email = 'mdalfaz.dev@gmail.com';
// delete person.age;

// console.log(Object.keys(person));
// console.log(Object.values(person));
// console.log(Object.entries(person));
// console.log(person.name);
// console.log(person['age']);
// console.log(person);

// for (let key in person) {
//   console.log(person[key]);
// }

// // PRACTICE 2 //
// const marks = {
//   math: 80,
//   english: 70,
//   physics: 60,
// }
// let sum = 0;

// for (let key2 in marks) {
//   sum = sum + marks[key2];
// }
// console.log(sum);