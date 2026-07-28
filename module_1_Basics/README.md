# TypeScript Practice Problems

A collection of TypeScript problems solved while learning TypeScript from **Basic** to **Intermediate** concepts.

---

## Repository Goal

This repository documents my TypeScript learning journey through hands-on coding challenges. Each problem focuses on one or more TypeScript concepts and gradually increases in difficulty.

---

## Topics Covered

- Basic Types
- Functions
- Arrays
- Objects
- Type Aliases
- Interfaces
- Optional Properties
- Union Types
- Type Narrowing
- Generics
- Generic Constraints
- Generic Interfaces
- `keyof`
- Indexed Access Types (`T[K]`)

---

## Progress

| Completed | Total |
|-----------|-------|
| 12 | ∞ |

---

# Problem 1 — Introduction

## Difficulty

⭐ Beginner

## Concepts

- Basic Types
- Functions

## Objective

Create a function called `introduce`.

## Requirements

The function should take **three parameters**:

- `name` → `string`
- `age` → `number`
- `isStudent` → `boolean`

The function should return a string in the following format.

### If `isStudent` is `true`

```text
Hi, my name is Alice. I am 22 years old and I am a student.
```

### If `isStudent` is `false`

```text
Hi, my name is Bob. I am 30 years old and I am not a student.
```

## Examples

```ts
introduce("Alice", 22, true);
// Hi, my name is Alice. I am 22 years old and I am a student.

introduce("Bob", 30, false);
// Hi, my name is Bob. I am 30 years old and I am not a student.
```

## Constraints

- Use TypeScript type annotations for all parameters.
- Specify the function's return type.
- Do not use `any`.

---

# Problem 2 — Positive Sum

## Difficulty

⭐ Beginner

## Concepts

- Arrays
- `filter()`
- `reduce()`

## Objective

Create a function called `sumPositiveNumbers`.

## Requirements

The function should take one parameter:

- `numbers` → `number[]`

Return the sum of only the positive numbers.

## Examples

```ts
sumPositiveNumbers([1, -2, 3, 4, -5]);
// 8

sumPositiveNumbers([-1, -2, -3]);
// 0

sumPositiveNumbers([10, 20, 30]);
// 60
```

## Constraints

- Use TypeScript type annotations.
- Return type must be `number`.
- Do not use `any`.

---

# Problem 3 — Full Name

## Difficulty

⭐ Beginner

## Concepts

- Objects
- Inline Object Types

## Objective

Create a function called `getFullName`.

## Requirements

The function should accept one parameter:

```ts
{
    firstName: string;
    lastName: string;
}
```

Define the object type inline (do not use an interface).

Return the full name as a string.

## Examples

```ts
getFullName({
    firstName: "John",
    lastName: "Doe",
});
// "John Doe"

getFullName({
    firstName: "Jane",
    lastName: "Smith",
});
// "Jane Smith"
```

## Constraints

- Define the object type inline.
- Specify the return type.
- Do not use `any`.

---

# Problem 4 — User Info

## Difficulty

⭐ Beginner

## Concepts

- Type Aliases
- Optional Properties
- Nullish Coalescing (`??`)

## Objective

Create a type named `User` and a function called `getUserInfo`.

## Requirements

```ts
type User = {
    name: string;
    age: number;
    email?: string;
}
```

Return:

- `"Name: John, Age: 25, Email: john@example.com"` if email exists.
- `"Name: John, Age: 25, Email: Not Provided"` otherwise.

## Constraints

- Use the `User` type.
- Use optional properties correctly.
- Do not use `any`.

---

# Problem 5 — Format ID

## Difficulty

⭐⭐ Beginner

## Concepts

- Union Types
- Type Narrowing
- `typeof`

## Objective

Create a function called `formatId`.

## Requirements

Accept:

```ts
id: string | number
```

Return:

```text
ID: 123
```

or

```text
ID: ABC123
```

depending on the provided value.

## Constraints

- Use `typeof` for type narrowing.
- Return type must be `string`.

---

# Problem 6 — Double Value

## Difficulty

⭐⭐ Beginner

## Concepts

- Union Types
- Type Narrowing

## Objective

Create a function called `double`.

## Requirements

If the value is a number, return double its value.

If the value is a string, return the string repeated twice.

## Examples

```ts
double(5);
// 10

double("TS");
// "TSTS"
```

---

# Problem 7 — Product Status

## Difficulty

⭐⭐ Beginner

## Concepts

- Interfaces

## Objective

Create an interface called `Product` and implement `getProductStatus`.

## Requirements

```ts
interface Product {
    name: string;
    price: number;
    inStock: boolean;
}
```

Return whether the product is in stock.

---

# Problem 8 — Passed Students

## Difficulty

⭐⭐ Beginner

## Concepts

- Interfaces
- Arrays
- `filter()`

## Objective

Return only students whose marks are **40 or above**.

---

# Problem 9 — First Element

## Difficulty

⭐⭐ Intermediate

## Concepts

- Generics

## Objective

Create a generic function that returns the first element of an array.

---

# Problem 10 — Print Length

## Difficulty

⭐⭐ Intermediate

## Concepts

- Generic Constraints
- `extends`

## Objective

Create a generic function that accepts any value having a `length` property and returns:

```text
Length: X
```

---

# Problem 11 — API Response

## Difficulty

⭐⭐ Intermediate

## Concepts

- Generic Interfaces

## Objective

Create a generic interface named `ApiResponse<T>` and use it with different data types.

---

# Problem 12 — Get Property

## Difficulty

⭐⭐⭐ Intermediate

## Concepts

- `keyof`
- Indexed Access Types
- Generics

## Objective

Create a generic function that safely retrieves a property from an object using `keyof`.

---

## Repository Structure

```
typescript-practice/
│
├── 01-introduction/
├── 02-positive-sum/
├── 03-full-name/
├── 04-user-info/
├── 05-format-id/
├── 06-double-value/
├── 07-product-status/
├── 08-passed-students/
├── 09-first-element/
├── 10-print-length/
├── 11-api-response/
├── 12-get-property/
└── README.md
```

---

## Future Topics

- Enums
- Classes
- Access Modifiers
- Abstract Classes
- Utility Types
- Type Guards
- Function Overloading
- Mapped Types
- Conditional Types
- `infer`
- Advanced Generics
- Real-world TypeScript Challenges