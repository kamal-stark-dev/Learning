// Functions
function calculateTax(income: number, taxYear: number = 2022): number {
  if (taxYear < 2022) return income * 1.2;
  return income * 1.3;
}

console.log(calculateTax(40_000));

// Objects
let employee: {
  readonly id: number;
  name: string;
  retire: (date: Date) => void;
} = {
  id: 1,
  name: "Jake",
  retire: (date: Date) => {
    console.log(date);
  },
};

console.log(employee);

// employee.salary = 50_000; // will give error, can't add new properties in TS
// employee.id = 2; // will give error as id is set to readonly

// as we can see that this can become tedious especially when we want to make more
//  employee objects and to fix that we'll use *Type Aliasing*

// Type Aliasing
type Employee = {
  readonly id: number;
  name: string;
  salary: number;
};

let employee2: Employee = {
  id: 2,
  name: "Wilson",
  salary: 60_000,
};

console.log(employee2);
