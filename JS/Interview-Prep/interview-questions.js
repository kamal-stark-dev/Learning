// Hoisting - Global Execution Context (Memory Phase -> Code Phase)

// age = 100;

// console.log("Value of age is:", age);

// var age = 21;

// console.log("Value of age is:", age);

// let, const -> Temporal Dead Zone (an area which will give reference error if we try to access the variable before its initialization)
// Note: let and const also has hoisting but due to TDZ we get reference errorl

// age = 100; // temporal dead zone

// console.log("Value of age is:", age); // temporal dead zone

// let age = 21;

// console.log("Value of age is:", age);

//

// myFunc();

// var myFunc = function() {
//   console.log("first");
// };

// myFunc();

// function myFunc() {
//   console.log("second");
// }

// myFunc();

// iife - immediately invoked function expression

// var variable = 10;

// (() => {
//   console.log(variable);
//   variable = 20;
//   console.log(variable);
// })(); // iife

// console.log(variable);
// var variable = 30;

//

// variable = 10;

// (() => {
//   foo = 100;
//   console.log(variable);
//   var foo = 100;
//   variable = 20;
//   console.log(variable);
// })();

// console.log(foo); // reference error as foo is not in [Global Execution Context] -> only in Function Context (Local)
// console.log(variable);
// var variable = 30;

//

// var fullname = "Kamal Stark";

// var obj = {
//   fullname: "Hacked Full Name",

//   prop: {
//     fullname: "Inside Prop",
//     getFullname: function () {
//       return this.fullname;
//     },
//   },

//   getFullname: function () {
//     return this.fullname;
//   },

//   getFullnameV2: () => { // this will refer to gloabl context -> {} in our caase and this will refer to window object in browser
//     return this.fullname;
//   },

//   getFullnameV3: (function () {
//     return this.fullname;
//   })(), // this expression will invoke and the returned value will get assigned to getFullnameV3
// };

// console.log(obj.prop.getFullname()); // Inside Prop
// console.log(obj.getFullname());      // Hacked Full Name
// console.log(obj.getFullnameV2());    // Depends on outer this
// console.log(obj.getFullnameV3);    // Depends on outer this
// console.log(obj.getFullnameV3());    // error as it's not a function

//

// const kamal = {
//   name: "Kamalveer Singh",
//   sayName: function () {
//     console.log(this.name);
//   },
// }

// const john = {
//   name: "John Doe",
//   sayName: function () {
//     console.log(this.name);
//   },
// }

// function sayMyName() {
//   console.log(this.name);
// }

// sayMyName();
// sayMyName.call(john);

// john.sayName();
// john.sayName.call(kamal); // now this will refer to kamal obj

//

// const jake = {
//   name: "Jake",
//   getName: function () {
//     console.log(this.name);
//   }
// }

// setTimeout(jake.getName, 100);

// // bind is similar to call but it returns a new function instead
// const newFn = jake.getName.bind(jake);
// setTimeout(newFn, 100);

// // or we can give it a closure
// setTimeout(() => {jake.getName()}, 100);

//

// const obj = {
//   height: 30,
// };

// console.log(obj.height);

// delete obj.height;

// console.log(obj.height);

// const obj2 = Object.create({ // will put the props into obj2.Prototype rather than the obj2
//   height: 30,
// });

// console.log(obj2.height); // won't delete the prototype prop

// delete obj2.height;

// console.log(obj2.height);
