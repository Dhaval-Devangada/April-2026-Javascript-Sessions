/**
 * ideally whatever the methods we declare inside the class should be the part of object but why here coding() and reading()   are not part of object.
 * 
 * That's a very good question. Your thinking is correct from an object-oriented programming perspective: **the methods we declare inside a class belong to that class and can be accessed through its objects.**

But JavaScript has a specific way of storing class methods.

The important distinction is:

**A method can be accessible through an object without being stored directly inside that object.**

Let's understand why.

## **1. JavaScript uses the prototype to store class methods**

Consider this example:

```
class Employee {
    name = "Komal";
    age = 18;

    coding() {
        console.log(this.name + " is coding");
    }

    reading() {
        console.log(this.name + " is reading");
    }
}

let emp = new Employee();
```

When you create an object:

```
let emp = new Employee();
```

JavaScript creates an object with its own properties:

```
{
    name: "Komal",
    age: 18
}
```

But it does not copy `coding()` and `reading()` into the object.

Instead, those methods are stored in:

```
Employee.prototype
```

## **2. How does JavaScript access those methods?**

JavaScript connects the object to its class prototype.

**emp (Object)**

`name: "Komal"`

`age: 18`

Prototype link (`[[Prototype]]`)

**Employee.prototype**

`coding()`

`reading()`

When you execute:

```
emp.coding();
```

JavaScript follows this process:

1. Looks for `coding()` directly inside `emp`.
2. Doesn't find it.
3. Checks `Employee.prototype`.
4. Finds `coding()` and executes it.

This mechanism is called the **Prototype Chain**.

## **3. Prove it yourself**

Run this code:

```
console.log(emp.hasOwnProperty("coding")); 
// false

console.log(emp.hasOwnProperty("reading")); 
// false

console.log(typeof emp.coding);
// function

console.log(typeof emp.reading);
// function

console.log(Employee.prototype.hasOwnProperty("coding"));
// true
```

Notice something interesting:

- `emp.coding` exists and is accessible.
- But `coding` is not an own property of `emp`.
- It belongs to `Employee.prototype`.

## **4. Why does JavaScript work this way?**

Imagine creating 100 employee objects.

If JavaScript copied both methods into every object, it would create 100 separate copies of those methods.

Instead, JavaScript stores the methods once on the prototype, and all 100 objects can share them.

Key takeaway

**Class methods are shared through the prototype, whereas class fields are created separately on each object.**

This is intentional JavaScript behaviour, not a limitation.

For your Playwright and JavaScript learning, remember these three terms:

- **Instance properties:** Properties directly belonging to an object.
- **Prototype methods:** Methods shared by objects created from a class.
- **Prototype chain:** The mechanism JavaScript uses to find inherited properties and methods.
 */
/**
 * then why below functions are part of the object? what the diff between above methods and below methods?
  running = function () {     //this has no name after the "function". This is annonymous function. how we will call this function- using expression name
    console.log(this.name, ' is running');
  }

  //can we create the "arrow function" without parameter? [it is annonymous function]
  printing = () => {    //this has no name after the "function". This is annonymous function. how we will call this function- using expression name
    console.log(this.name, ' is printing');
  }

  //can we create the "arrow function" with parameter? [it is annonymous function]
  calc = (a, b) => {
    return a + b;
  }
 */

/**
 * The difference is in **how you declare the functions inside the class**.

Although both approaches create functions, JavaScript treats them differently:

1. `coding()` and `reading()` are **class methods** (prototype methods).
2. `running`, `printing`, and `calc` are **class fields that store functions** (instance properties).

Let's break this down.

## **1. First approach: Normal class methods**

```
class Employee {
  coding() {
      console.log(this.name, ' is coding');
  }

  reading() {
      console.log(this.name, ' is reading');
  }
}
```

Here, `coding()` and `reading()` are defined using the class method syntax.

JavaScript stores them inside:

```
Employee.prototype
```

They are shared by all objects created from the `Employee` class.

## **2. Second approach: Functions assigned to class fields**

```
class Employee {
  running = function () {
      console.log(this.name, ' is running');
  }

  printing = () => {
      console.log(this.name, ' is printing');
  }

  calc = (a, b) => {
      return a + b;
  }
}
```

Here, something different is happening.

For example:

```
running = function () {
  console.log(this.name, ' is running');
}
```

You are assigning a function to a class field called `running`.

When you create an object:

```
let emp = new Employee();
```

JavaScript creates the `running` property directly inside that object and assigns the function to it.

Conceptually:

```
emp = {
  running: function () {},
  printing: () => {},
  calc: (a, b) => {}
}
```

That's why these functions appear in your `console.log(emp)` output.

## **3. Main differences**

| Feature                | Normal method | Function expression       | Arrow function        |
| ---------------------- | ------------- | ------------------------- | --------------------- |
| Example                | `coding() {}` | `running = function() {}` | `printing = () => {}` |
| Stored in              | Prototype     | Object                    | Object                |
| Shared between objects | Yes           | No                        | No                    |
| Own `this`             | Yes           | Yes                       | No                    |
| Can accept parameters  | Yes           | Yes                       | Yes                   |
| Can return values      | Yes           | Yes                       | Yes                   |

## **4. Important: Anonymous function vs named function**

You mentioned that `running` is an anonymous function because there is no name after `function`.

You are correct about the syntax, but there is one additional detail.

```
running = function () {
  console.log("Running");
}
```

- `running` is the property name.
- `function () {}` is an anonymous function expression.
- You call it using `emp.running()`.

You can also write:

```
running = function runEmployee() {
  console.log("Running");
}
```

Now `runEmployee` is the function's internal name, but you still call it using:

```
emp.running();
```

## **5. Can arrow functions have parameters?**

Absolutely! Arrow functions can be created with zero, one, or multiple parameters.

```
// Zero parameters
printing = () => {
  console.log("Printing");
}

// One parameter
greeting = (name) => {
  console.log("Hello", name);
}

// Multiple parameters
calc = (a, b) => {
  return a + b;
}
```

You can also simplify them:

```
calc = (a, b) => a + b;
```

## **6. Try this practical example**

```
class Employee {

  name = "Komal";

  // Prototype method
  coding() {
      console.log(this.name, "is coding");
  }

  // Function expression
  running = function () {
      console.log(this.name, "is running");
  }

  // Arrow function
  printing = () => {
      console.log(this.name, "is printing");
  }
}

let emp = new Employee();

emp.coding();
emp.running();
emp.printing();

console.log(emp);
```

**Remember this simple rule:**

**Normal class method**

`coding() {}`

Prototype

**Function expression as class field**

`running = function() {}`

Object property

**Arrow function as class field**

`printing = () => {}`

Object property

One more important point for your Playwright learning: **Arrow functions do not have their own&#x20;**`this`**; they inherit&#x20;**`this`**&#x20;from the surrounding context.** Normal methods and normal function expressions have their own `this` depending on how they are called.

This distinction becomes especially important when writing Playwright callbacks and page-object methods.
 */

/**
 * where the prototype is stored?
 */

/**
 * In JavaScript, the **prototype is stored as an object in memory**, and every object created using a class has an internal link to its class's prototype.

Let's understand where it is stored.

## **1. Where is&#x20;**`Employee.prototype`**&#x20;stored?**

Consider:

```
class Employee {
    coding() {
        console.log("Coding");
    }

    reading() {
        console.log("Reading");
    }
}

let emp = new Employee();
```

When JavaScript executes this code:

1. It creates the `Employee` class.
2. It creates an object called `Employee.prototype`.
3. It stores `coding()` and `reading()` inside that prototype object.
4. When `emp` is created, JavaScript links `emp` to `Employee.prototype`.

## **2. Visual representation**

## **JavaScript memory (conceptual view)**

**emp — Instance object**

`name: "Komal"`

`age: 18`

Internal [[Prototype]] link ↓

**Employee.prototype — Separate object**

`coding: function() {}`

`reading: function() {}`

These are separate objects connected through an internal prototype link.

## **3. How can you access the prototype?**

Try these three statements:

```
console.log(Employee.prototype);

console.log(Object.getPrototypeOf(emp));

console.log(emp.__proto__);
```

All three let you inspect the prototype object in this example.

However, prefer:

```
Object.getPrototypeOf(emp);
```

`__proto__` is a legacy accessor.

## **4. Check whether both are connected**

```
console.log(
    Employee.prototype === Object.getPrototypeOf(emp)
);
```

Output:

```
true
```

This proves that `emp` is linked to `Employee.prototype`.

## **5. What happens when you create another object?**

```
let emp1 = new Employee();
let emp2 = new Employee();

console.log(
    Object.getPrototypeOf(emp1) ===
    Object.getPrototypeOf(emp2)
);
```

Output:

```
true
```

Both objects share the same prototype.

**Remember these three concepts:**

| Term                 | Meaning                                   |
| -------------------- | ----------------------------------------- |
| `Employee.prototype` | Prototype object created for the class    |
| `emp`                | Instance object                           |
| `[[Prototype]]`      | Internal link from `emp` to its prototype |

**Important:** The prototype is not physically stored inside the `emp` object. It is a separate object in memory, connected through `emp`'s internal `[[Prototype]]` link.
 */

/**
 * So does it mean that prototype is stored inside the heap?
 */

/**
 * Yes! **Conceptually,&#x20;**`Employee.prototype`**&#x20;is stored in the Heap memory.**

In JavaScript, objects and functions are generally allocated in heap memory. Since `Employee.prototype` is an object, it is stored there.

Let's visualize it:

## **JavaScript memory (simplified)**

**Stack Memory**

`emp` → reference to an object

`Employee` → reference to the class constructor

References connect to objects in Heap

Heap Memory

**Employee instance**

- name
- age
- internal `[[Prototype]]` link

**Employee.prototype**

- coding()
- reading()

### **Verify it with code**

```
class Employee {
    coding() {
        console.log("Coding");
    }
}

let emp = new Employee();
```

- `emp` references the employee instance.
- The employee instance has an internal `[[Prototype]]` link.
- That link points to `Employee.prototype`.
- `Employee.prototype` is a separate object in the heap.

### **One important clarification**

JavaScript specifications do not mandate a particular physical memory layout or require a literal stack-and-heap implementation. This is the conventional conceptual model used to understand JavaScript memory.

**Interview-ready answer:**

"Yes, prototype objects are generally allocated in heap memory because they are objects. Every instance has an internal `[[Prototype]]` link that points to the prototype object, allowing instances to share methods without creating separate copies."
 */