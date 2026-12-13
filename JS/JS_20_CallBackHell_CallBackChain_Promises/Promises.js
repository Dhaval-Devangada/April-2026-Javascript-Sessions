/**
 * Program - 3 
 */

/**
 * Promises is one of the amazing feature of the javascript.
 * Promises are used very frequently in the PW or in any web automation tool/javascript based tool.
 * what do you mean by promises/promise? 
 * I promise you something but I can not guerrenty or what if I won't be able to do it.
 * example:
 * you are ordering a pizza from the pizza hut..so pizza-hut guy says that we have received your order 
 * 
 * Promises actually having 3 states 
 * 1. Pending (your task is pending) - we received your task but right now it's in pending state - we are preparing the pizza for you. so we can say "pending/inProgress"
 * once the preparation is done, the there are two outcomes
 * 2.Resolve --fullfillment -return the resourse[data] -  what if pizza is ready and pizza is delivered
 * what if there is rain outside / delivery boy is not available/payment got failed/due to some issue delivery boy is not able to find the address/any other issue 
 * then in above cases our promise is rejected. it means task could not be completed. so this is called rejection. it could not be fulfilled.
 * 3. rejected --reason (error reason)
 * 
 * so always remember "promise" is what
 * Naveen promises us that he will complte this training for sure
 * so right now training is in progress
 * and we weill try to resolve it once the training is over then training is fulfilled
 * but what if something happned - training could not be completed - 
 * it could not be resolved.
 * it could be rejected.
 * 
 * so every promise, whenever we are landing on the webpage 
 * we say that hey "display the footer","display the logo", so it is doing a callback with the proper promise
 * that hey we will display the logo but there is no guerennty 
 * I will give you the user object but there is no guerenty. if it is available then we will give you the user otherwise the task is rejected
 * so remember that "whenever fullfilment is completed and it's completely resolved then we have to return the resourse ". in our pizaa scenario, we have to return the pizza
 * but if promise is rejected - they/we could not fullfill your requirement /we could not fullfill your promise. it is rejected 
 * then we have to give what 
 * Rejection always happen with the reason behind that 
 * what is the reason, why have you rejected this. [delivery boy is not available/it's raining outside ...etc...]
 * 
 * in case of API
 * user data is received/resource we have requested is received successfully - it means our promise is resolved.
 * and if we did not receive the user data then our request got rejected with reason thatc [server is down...etc]
 */

/**
 * so below are the 3 states of the promises 
 * 1. Pending (your task is pending)
 * 2. Resolve --fullfillment -return the resourse[data]
 * 3. rejected --give/retuen the reason (error reason)
 */

/**
 * how to create a promise in JS?
 * create a Promise:by using Promise which is there in the Javascript 
 * whenever we are creating a "Promise" then we have to supply 2 parameters
 * Promise(executor: (resolve: (value: any) => void, reject: (reason?: any) => void) => void): Promise<any>
 * 2 parameters are below (below are the 2 callback we need to supply in the promise)
 * 1. resolved
 * 2. rejected
 * 
 * sp above are the two parameter we need to supply as an arrow function to the Promise
 * so we can say a Promise is taking "callback" with two parameters or we can say 
 * Promise is taking one callback function like this "(resolve, reject)=>{   }" and that entire "callback function" is having 
 * 2 more function one is "resolve" and another is "rejected"
 * we can write any name instead of "resolve" and "rejected"
 */
let pizzaPromise = new Promise((resolve, reject) => {
    //do something here [like preparing a pizza]
    let success = true; //pizza is ready now  //false - pizza is not ready

    if (success) { //condition is satidfied 
        resolve('Pizza') //resolve is a callback function so we need to use "()"
        //whenever we have to call the resolve, we have to do what
        //resolve can do two things 
        //1.either don't return anything 
        //2.return resource data

        //here we don't need to write "return" 
        //here whatever we write inside the "resolved" will be "returned" automatically

    } else {
        //whenever we are rejecting the "Promise" then we have to give a reason, always remember that
        reject('delivery boy is not available....') //this is our callback function
    }
});

/**
 * we have created "new Promise" object like "new Employee"
 * "Promise" is kind of a class that is already there in the javascript, we are just creating the object here
 * we can store it in the reference varibale "pizzaPromise"
 * now how we will call the above "promise"?
 * we have to call by using the expression name/reference name
 * our whole "new Promise" is kind of the object inside the heap memory 
 * "Promise" is not a function, so we don't need to supply anything while we call the promise
 * "Promise" is just and Object, we need to call the object by using reference variable
 */

/**
 * now whenever we are using object reference name with the Promise
 * and 
 * whenever any "Promise" is giving you the "resolve" then we need to use "then" method 
 * whenever any "Promise" is giving you the "rejected/error" then we need to use "catch" method 
 * Dosen't matter that  "Promise" is giving you the "resolve/rejected" but always go inside the "finally" method 
 */
pizzaPromise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log('close the app');
    })
//then is also saying that give me the callback
//so what exactly the purpose of "then" method -> "then" method will be called whenever the "Promise" is geting resolved
//here when "Promise" is "resolved" then it is returning the "pizza" -> so that "pizza" will be returned/delivered to "then" method
//now what exactly then has to do now, "then" says, whatever the "data" you are giving to me , I will store it in "result" variable
//now with the help of arrow function we will print the "result"
//if "promise" is giving us "rejected/error" or here "success" is giving us "false" then we need write "catch"  after ".then"
//always make a habit of writing the ".catch" method after ".then" , because "promise" might give you the "error" as well
//catch is also saying that give me the "callback" function
//and here what exacly "rejection" is giving us -> "rejection" is giving us the "reason"
//now if the "promise" is "rejected" then entire "error message" will be given to "error" variable in "catch" block
//now run above program with "success" = ture and "success" = false
//similier kind of code we write when we work with the API, error will return "API" error codes when the data is not found/error then it will be printed on the POTMAN
//now we can write the "finally" after ".catch" block, and finally says dosen't matter "promise" is rejected/resolved, anyhow I will execute the "finally" block
//but "finally" will take what, it will take blank arrow, and we can write our logic inside the "arrow" function.so here it says , pizza is delivered then close the app or "delivery boy is not available" then also close the app
//here "then", "catch" and "finally" are not the concept of "exception handling", here these are methods
//here "resolve and reject" are behvaing like "callback" function because we are calling those function later on inside the "Promise"
//it's not mendetory to write "catch" or "funally", we can stop after "then" also
//but its not ideal to not include "catch" here , because if "pizza" is not delivered then nothing will happen on the page
//try to run above code by removing "catch and finally methods"
//we will get an error that "Promise" is rejected but we are not handling the error/rejection
//so always write then and catch and use finally to print the message or something 