/*
JavaScript has built-in types like number, string, boolean, null, undefined, and object.

TypeScript extends this list and introduces new types like any, unknown, never, enum, tuple.
*/

let sales: number = 123_456_789;
let age = 21; // ts can automatically infer the variable types (number in this case)
let course = "TypeScript"; // string
let is_published = true;

// any type
let level; // if we don't initialize a variable it'll take the type `any` (and can give it any type later)

level = 100;
level = "hard"; // no errors

// but this loosed the entire idea of type safety, so as a best practice we should avoid using any type

function render(document: any) {
  console.log(document);
}

// arrays
let numbers: number[] = [1, 2, 3];

// numbers[2] = "3"; // will cause an error

numbers.forEach((n) => n.toFixed);

// tuples
let user: [number, string] = [1, "Kamalveer"];

// enums - PascalCase
const enum Size {
  Small = 1,
  Medium,
  Large,
}

let mySize: Size = Size.Large;
console.log(mySize);
