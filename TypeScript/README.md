# Learning TypeScript goes brrr...

### What is TypeScript?

> **TypeScript** is a programming language created at Microsoft to adress shortcomings of JavaScript. You can think of JS as a kid without any discipline and does whatever he/she want whereas TS is a kid with discipline and follows stricter rules.

TS is a programming language built on top of JS so technically every JS file is a valid TS file. TS provides some really helpful features to JS that help us build more robust and maintainable applications in less time.

### Benefits/Features of TypeScript

**Static Typing** (data types of variables and expressions are checked at compile time rather than at runtime)

- explicit declarations (`int age = 21;` rather than `age = 21;`)

> NOTE: Languages like Ocaml, TypeScript, or Rust can often infer a variable's type automatically from its assigned value while still enforcing strict checks.
>
> For example:
>
> ```typescript
> let count = 10; // inferred as number
> let username = "Alice"; // inferred as string
> let isActive = true; // inferred as boolean
>
> // count = "ten";         // Error: Type 'string' is not assignable to type 'number'
> ```

**Other features include**: Code completion, refactoring, and shorthand notations.

### Drawbacks of TypeScript

1. **Compilation** - there is always a compilation step involved as browsers don't understand TypeScript code - this process is called Transpilation

![Transpilation](./assets/readme-images/ts-transpilation.png)

2. **Discipline in Coding** - as it is more stricter than JavaScript, so the developers need to be more careful.

**Tip**: Use TypeScript for medium to large projects and JavaScript for simple projects.

### Setting up the development environment

The first thing we need is Node.js as we need the npm(node-package-manager) to install the typescript compiler.

Then open the terminal and type the following command:

```bash
npm i -g typescript
```

Use the following command to verify the installation (it should show the version):

```bash
tsc -v
```

### Hello World

As we know that we JavaScript code is also valid TypeScript code. So, we can `console.log` for printing `Hello, World!`.

```ts
console.log("Hello, World!");
```

Then open your terminal and type `tsc hello.ts` and press _Enter_, it'll compile the typescript code into valid javascript code and create a `hello.js` file.

You can run the `hello.js` file with node - `node hello.js`.
