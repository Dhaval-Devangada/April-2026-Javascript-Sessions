/**
 * Partly. It's only correct if the product being removed is always the first one in the cart. `shift()` removes index 0 and nothing else, so it can't remove a specific product like "samsung" from the middle. For that you would use `splice()` with `indexOf()`, or `filter()`.

A more accurate wording is:

```javascript
//usecase: removing the first item from the cart (e.g. the oldest added product, if new items are added with push())
```

`shift()` fits best when the array works as a **queue (FIFO: first in, first out)**. Some use cases:

1. **Print or job queue:** process the oldest job first.
   ```javascript
   let printQueue = ['doc1.pdf', 'doc2.pdf', 'doc3.pdf'];
   let nextJob = printQueue.shift(); // 'doc1.pdf' gets printed first
   ```

2. **Customer support or ticket queue:** the person who waited longest is served first.
   ```javascript
   let waitingCustomers = ['Tom', 'Anna', 'Raj'];
   let serving = waitingCustomers.shift(); // 'Tom'
   ```

3. **Test data pool:** give each test the next unused record, so no two tests share the same one (useful in Playwright or any automation).
   ```javascript
   let users = ['user1@test.com', 'user2@test.com', 'user3@test.com'];
   let testUser = users.shift(); // each test takes a fresh user
   ```

4. **Retry or step queue:** run steps or failed items in the order they were added.
   ```javascript
   let steps = ['login', 'search', 'addToCart', 'checkout'];
   while (steps.length > 0) {
       let step = steps.shift();
       console.log('Running:', step);
   }
   ```

5. **Fixed-size history or log:** when the list gets too long, drop the oldest entry.
   ```javascript
   let recentSearches = ['imac', 'samsung', 'iphone'];
   recentSearches.push('macbook');
   if (recentSearches.length > 3) recentSearches.shift(); // removes 'imac'
   ```

6. **Processing command-line or input arguments:** take one value at a time from the front.
   ```javascript
   let args = ['--env', 'qa', '--headless'];
   let firstArg = args.shift(); // '--env'
   ```

The pattern is `push()` to add at the end and `shift()` to take from the front, which gives you a queue. For removing a product from anywhere in the cart, use:

```javascript
let cart = ['imac', 'samsung', 'iphone', 'macbook'];
let idx = cart.indexOf('iphone');
if (idx !== -1) cart.splice(idx, 1); // removes 'iphone'
```
 */