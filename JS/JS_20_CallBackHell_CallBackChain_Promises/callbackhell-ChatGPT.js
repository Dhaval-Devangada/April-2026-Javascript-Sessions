/**
 * # JavaScript Notes: Callback Functions & Callback Hell

## 1. What is a Callback Function?

A callback is a function that we pass as an argument to another function so that it can be executed later.

**Simple definition:**

A function passed as an argument to another function is called a callback function.

### Example

```javascript
function getUserData(callback) {

    console.log('Fetching user data...');

    let user = {
        name: 'Vaibhav',
        role: 'SDET 3'
    };

    callback(user);
}

getUserData((user) => {

    console.log(user.name);
    console.log(user.role);

});
```

### Understanding the code

1. `getUserData()` is the main function.
2. `callback` is a parameter that accepts another function.
3. We pass an arrow function while calling `getUserData()`.
4. `callback(user)` executes the function we passed.
5. The `user` object is passed as an argument to that function.

**Remember:** A callback is just a normal function passed as an argument to another function.

---

## 2. Understanding setTimeout()

`setTimeout()` is used to schedule a function for execution after a specified delay.

**Syntax:**

```javascript
setTimeout(() => {
    // Code to execute later
}, delay);
```

The delay is specified in milliseconds.

| Time | Milliseconds |
|---|---:|
| 1 second | 1000 |
| 5 seconds | 5000 |
| 10 seconds | 10000 |
| 30 seconds | 30000 |
| 1 minute | 60000 |

### Example: Fetching user data after 4 seconds

```javascript
function getUserData(callback) {

    setTimeout(() => {

        let user = {
            name: 'Vaibhav',
            role: 'SDET 3'
        };

        callback(user);

    }, 4000);
}

getUserData((user) => {

    console.log(user.name);
    console.log(user.role);

    if (user.role === 'SDET 3') {
        console.log('Test Passed');
    }

});
```

### Execution flow

1. We call `getUserData()`.
2. JavaScript encounters `setTimeout()`.
3. The function inside `setTimeout()` is scheduled for execution after 4 seconds.
4. JavaScript continues executing other code without waiting.
5. After approximately 4 seconds, the user object is created.
6. `callback(user)` executes.
7. User information is printed.

**Important:** This example simulates fetching data. It does not actually connect to a database or API.

---

## 3. Does setTimeout() delay the entire function?

No. It delays only the execution of the function passed inside `setTimeout()`.

### Example

```javascript
function getUserData(callback) {

    console.log('Step 1');

    setTimeout(() => {

        let user = {
            name: 'Vaibhav',
            role: 'SDET 3'
        };

        console.log('Step 2');

        callback(user);

        console.log('Step 3');

    }, 4000);

    console.log('Step 4');
}

getUserData((user) => {

    console.log('Step 5');
    console.log(user.name);

});
```

### Output immediately

```text
Step 1
Step 4
```

### Output after approximately 4 seconds

```text
Step 2
Step 5
Vaibhav
Step 3
```

### Why?

The complete function passed to `setTimeout()` is scheduled for later execution.

Everything outside `setTimeout()` executes normally without waiting.

**Remember:**

The delay is not specifically for `callback(user)`. It applies to the entire function passed to `setTimeout()`.

---

## 4. What is the difference between callback and setTimeout?

| Callback | setTimeout |
|---|---|
| A function passed as an argument to another function | A JavaScript function that schedules another function for later execution |
| Used to execute another function | Used to introduce a delay before execution |
| Does not automatically create a delay | Uses a specified delay |
| Can be used with asynchronous or synchronous operations | Schedules execution asynchronously |

A callback does not necessarily mean asynchronous execution.

For example:

```javascript
function greet(callback) {

    console.log('Hello');

    callback();

}

greet(() => {
    console.log('Welcome');
});
```

Output:

```text
Hello
Welcome
```

Here, the callback executes synchronously because there is no asynchronous operation.

---

## 5. Different ways to write callback functions

### Approach 1: Anonymous function

```javascript
getUserData(function(user) {
    console.log(user.name);
});
```

### Approach 2: Arrow function

```javascript
getUserData((user) => {
    console.log(user.name);
});
```

### Approach 3: Named function

```javascript
function displayUser(user) {
    console.log(user.name);
    console.log(user.role);
}

getUserData(displayUser);
```

### Function reference vs function invocation

```javascript
getUserData(displayUser);   // Passes function reference

getUserData(displayUser()); // Executes function immediately
```

**Remember:**

- `displayUser` means passing the function reference.
- `displayUser()` means executing the function.

We generally pass the function reference when we want another function to decide when to execute it.

---

## 6. Where do we write API and Database logic?

This is an important concept.

Consider an application where we want to fetch user information.

### Database logic

The database-fetching logic is written inside the function responsible for fetching the data.

Example:

```javascript
function getUserData(callback) {

    console.log('Fetching data from DB...');

    // Assume this is a database query
    setTimeout(() => {

        let user = {
            id: 101,
            name: 'Vaibhav',
            role: 'SDET 3'
        };

        // Pass DB result to callback
        callback(user);

    }, 2000);
}

getUserData((user) => {

    console.log(user.name);
    console.log(user.role);

});
```

This is a simulated database operation. The actual SQL query would be executed using a database driver such as MySQL.

### Actual database query (MySQL example)

```javascript
connection.query(
    'SELECT * FROM users WHERE id = ?',
    [101],
    (error, results) => {

        if (error) {
            callback(error, null);
            return;
        }

        callback(null, results[0]);

    }
);
```

Here:

- `connection.query()` executes the SQL query.
- `results` contains the database response.
- `callback(null, results[0])` passes the fetched record to the caller.

### API logic

An API is used to communicate with the backend server.

Example of a simulated API response:

```javascript
function getUserData(callback) {

    console.log('Calling API...');

    setTimeout(() => {

        // Assume this is the API JSON response
        let apiResponse = {
            status: 200,
            data: {
                id: 101,
                name: 'Vaibhav',
                role: 'SDET 3'
            }
        };

        // Extract user data
        let user = apiResponse.data;

        // Pass data to callback
        callback(user);

    }, 2000);
}

getUserData((user) => {

    console.log(user.name);
    console.log(user.role);

});
```

Again, this is a simulated API response, not an actual HTTP request.

### Responsibilities

| Component | Responsibility |
|---|---|
| Database logic | Executes SQL query and fetches records |
| API logic | Sends HTTP request and receives response |
| Callback | Receives data and decides what to do with it |

**Important for automation testers:** Usually, Playwright tests consume APIs or interact with the UI. The backend is responsible for database queries.

---

## 7. What is Callback Hell?

Callback Hell occurs when we nest multiple callback functions inside one another to handle multiple asynchronous operations.

This makes code difficult to read, understand, debug and maintain.

It is also known as the Pyramid of Doom.

### Simple real-world example

Imagine we need to perform these operations:

1. Fetch user details.
2. Fetch user's orders.
3. Fetch payment details.
4. Fetch delivery details.

Each operation depends on the result of the previous operation.

### Example of Callback Hell

```javascript
function getUser(callback) {

    setTimeout(() => {

        console.log('User fetched');

        let user = {
            id: 101,
            name: 'Vaibhav'
        };

        callback(user);

    }, 1000);
}


function getOrders(userId, callback) {

    setTimeout(() => {

        console.log('Orders fetched');

        let orders = {
            orderId: 501,
            userId: userId
        };

        callback(orders);

    }, 1000);
}


function getPayment(orderId, callback) {

    setTimeout(() => {

        console.log('Payment fetched');

        let payment = {
            paymentId: 701,
            orderId: orderId
        };

        callback(payment);

    }, 1000);
}


function getDelivery(paymentId, callback) {

    setTimeout(() => {

        console.log('Delivery fetched');

        let delivery = {
            paymentId: paymentId,
            status: 'Delivered'
        };

        callback(delivery);

    }, 1000);
}


// Callback Hell starts here

getUser((user) => {

    getOrders(user.id, (orders) => {

        getPayment(orders.orderId, (payment) => {

            getDelivery(payment.paymentId, (delivery) => {

                console.log('User:', user.name);
                console.log('Order:', orders.orderId);
                console.log('Payment:', payment.paymentId);
                console.log('Delivery:', delivery.status);

            });

        });

    });

});
```

### Why is this called Callback Hell?

Look at the nested structure:

```javascript
getUser(() => {

    getOrders(() => {

        getPayment(() => {

            getDelivery(() => {

                // Final operation

            });

        });

    });

});
```

As the number of asynchronous operations increases, callbacks become deeply nested.

This creates several problems:

1. Code becomes difficult to read.
2. Debugging becomes difficult.
3. Error handling becomes complicated.
4. Maintaining the code becomes difficult.

---

## 8. How can we avoid Callback Hell?

Modern JavaScript provides two important solutions:

1. Promises
2. Async/Await

### Using Promises

Promises provide a cleaner way to handle asynchronous operations.

Instead of nesting callbacks, we can chain `.then()` methods.

```javascript
getUser()
    .then((user) => {
        return getOrders(user.id);
    })
    .then((orders) => {
        return getPayment(orders.orderId);
    })
    .then((payment) => {
        return getDelivery(payment.paymentId);
    })
    .then((delivery) => {
        console.log(delivery.status);
    })
    .catch((error) => {
        console.log(error);
    });
```

### Using Async/Await

Async/Await makes asynchronous code easier to read.

```javascript
async function getCompleteUserData() {

    try {

        const user = await getUser();

        const orders = await getOrders(user.id);

        const payment = await getPayment(orders.orderId);

        const delivery = await getDelivery(payment.paymentId);

        console.log('User:', user.name);
        console.log('Order:', orders.orderId);
        console.log('Payment:', payment.paymentId);
        console.log('Delivery:', delivery.status);

    }
    catch (error) {

        console.log('Error:', error);

    }

}

getCompleteUserData();
```

Notice how the code looks sequential, even though the operations are asynchronous.

---

## 9. Connection with Playwright Automation Testing

In Playwright, we commonly use async/await.

Example:

```typescript
import { test, expect } from '@playwright/test';

test('Validate user information', async ({ request }) => {

    // Send API request
    const response = await request.get(
        'https://example.com/api/users/101'
    );

    // Wait for and extract JSON response
    const user = await response.json();

    // Validate response
    expect(user.name).toBe('Vaibhav');

    expect(user.role).toBe('SDET 3');

});
```

Here:

- `async` allows us to use `await` inside the function.
- `await` waits for the Promise to settle before moving to the next statement.
- `request.get()` sends an API request.
- `response.json()` extracts the JSON response.
- `expect()` validates the data.

This is why understanding callbacks, Promises and async/await is important for Playwright automation.

---

## 10. Important Interview Questions

**Q1. What is a callback function?**

A function passed as an argument to another function so that it can be executed by that function.

**Q2. Is every callback asynchronous?**

No. A callback can be synchronous or asynchronous depending on how and when it is executed.

**Q3. Why do we use setTimeout()?**

To schedule a function for execution after a specified delay.

**Q4. Does setTimeout() block JavaScript execution?**

No. It schedules the callback for later execution. JavaScript continues executing other code.

**Q5. What is Callback Hell?**

Callback Hell occurs when multiple asynchronous operations are handled using deeply nested callbacks, making the code difficult to read and maintain.

**Q6. How can we avoid Callback Hell?**

We can use Promises and async/await.

**Q7. What is the difference between callback and Promise?**

A callback is a function passed to another function. A Promise is an object representing the eventual success or failure of an asynchronous operation.

**Q8. Why do we use async/await in Playwright?**

To handle asynchronous operations in a readable and maintainable way, such as API requests, navigation and element interactions.

---

## 11. Quick Revision

| Concept | Remember |
|---|---|
| Callback | Function passed as an argument |
| `callback(user)` | Executes callback and passes user data |
| `setTimeout()` | Schedules execution after a delay |
| Asynchronous | Operation that allows other code to continue while waiting |
| API | Communication between client and server |
| Database | Stores application data |
| Callback Hell | Deeply nested callbacks |
| Promise | Represents an eventual asynchronous result |
| Async/Await | Cleaner syntax for working with Promises |

### Learning sequence

1. Function and function arguments
2. Function reference vs function invocation
3. Callback functions
4. setTimeout() and asynchronous execution
5. Callback Hell
6. Promises
7. Async/Await
8. Playwright API automation

**My key takeaway:**

A callback tells JavaScript what function to execute after another function reaches the point where it needs to execute that callback. When multiple asynchronous operations depend on each other, deeply nested callbacks can create Callback Hell. Promises and async/await help us write cleaner code.
 */