class Animal {


    age;
    type;
    numberOfLegs;

    x = function walking(numberOfKM) {
        console.log(numberOfKM);
        console.log(age);
    }
    age = 25;
    //  console.log(age); //uncomment this - we can not write this statement here - to check - refer below
}


/**
 * 
 * There are a few issues in your code related to **JavaScript classes, class fields, and scope**. Let's understand them.

## **1. Your code**

```
class Animal {
    age;
    type;
    numberOfLegs;

    x = function walking(numberOfKM) {
        console.log(numberOfKM);
        console.log(age);
    }

    age = 25;

    console.log(age);
}
```

### **2. What are the problems?**

**Problem 1:&#x20;**`console.log(age)`**&#x20;inside the class**

```
console.log(age);
```

You cannot write standalone executable statements directly inside a class body.

A class body can contain:

- Properties (fields)
- Constructors
- Methods
- Getters and setters
- Static fields and methods

**Problem 2:&#x20;**`console.log(age)`**&#x20;inside the function**

```
x = function walking(numberOfKM) {
    console.log(numberOfKM);
    console.log(age);
}
```

Here, `age` is an instance property, not a standalone variable.

To access the instance property, use:

```
console.log(this.age);
```

## **3. Corrected code**

```
class Animal {
    age;
    type;
    numberOfLegs;

    x = function walking(numberOfKM) {
        console.log(numberOfKM);
        console.log(this.age);
    }

    age = 25;
}

let animal = new Animal();

animal.x(10);
```

**Output:**

```
10
25
```

## **4. Understand&#x20;**`this`**&#x20;(Important)**

**What does&#x20;**`this.age`**&#x20;mean?**

- `this` → Refers to the current object.
- `this.age` → Accesses the age property of the current object.

For example:

```
let animal = new Animal();

console.log(animal.age); // 25
```

## **5. Difference between&#x20;**`age`**&#x20;and&#x20;**`this.age`

| Expression | Meaning                                                |
| ---------- | ------------------------------------------------------ |
| `age`      | Looks for a variable named age in the accessible scope |
| `this.age` | Accesses the age property of the current object        |

**Remember for Playwright/JavaScript interviews:** Whenever you want to access an instance variable inside a class method, use `this.propertyName`.

One more thing: You can also write your function as a class method:

```
class Animal {
    age = 25;

    walking(numberOfKM) {
        console.log(numberOfKM);
        console.log(this.age);
    }
}

let animal = new Animal();
animal.walking(10);
```

This is generally the cleaner and more conventional way to define methods in JavaScript classes.
 */