/**
 * 
 * Program - 2 
 */

//callback hell - alson known as "pyramid of doom"
/**
 * why callback hell is not recommanded to use
 * and why it is very important to understand the "callback hell"
 */

/**
 * we all drink coffee - we all use coffee machine in the office 
 * how we use the coffee machine 
 * first we will start the machine 
 * will boil the water
 * will add the coffee powder 
 * will pour in the cup
 * will serve the cup and say
 * hey your coffee is ready 
 * 
 * so number of task that we have to perform here
 */

/**
 * so we will create the number of task here / number of functions here
 */

/**
 * first function says that 
 * hey you have to "startMachine" but 
 * you have to give me the "callback"
 * then we will write the "setTimeout" func inside the "startMachine"
 * and that "setTimeout" will take one "arrow function" and 
 * let's say "machine will take 2 seconds to start"
 * then under the "setTimeout" function we are calling the "callback" which we have passed to "startMachine" and that "callback" will be executed after 2 seconds
 */

function startMachine(callback) {
    setTimeout(() => {
        console.log('1. Machine started');
        callback();
    }, 2000) //to star the machine we need around 2 seconds of time
}

function boilWater(callback) {
    setTimeout(() => {
        console.log('2. Water boiled');
        callback();
    }, 3000)//water is getting boild and it will take arounf 3 seconds
}

function addCoffeePowder(callback) {
    setTimeout(() => {
        console.log('3. Coffee poweder added');
        callback();
    }, 4000) //to add the coffee is taking arounf 4 seconds
}

function pourInCup(callback) {
    setTimeout(() => {
        console.log('4. Poured In Cup');
        callback();//to pour in cup will take around 2 seconds
    }, 2000)
}

function serveCoffee(callback) {
    setTimeout(() => {
        console.log('5. Coffee is served');
        callback();
    }, 1000) //serve coffee will take around 1 second
}

/**
 * above every function is taking one callback
 * now we need to serve the coffee, how we will do that?
 */
//start the coffee prepration: (how we will do this?)
//which function I need to call first? - "startMachine" - we can not addTheCoffePowder without starting the machine
//now "startMachine" function says thay you have to give me the "callback" and that callback function, i will call after 2 seconds
//means I will start the mchine after 2 seconds  - now "1.Machine started" 
//so first we need to pass callback to startMachine - here "callback" is "simple arrow funciton"
//now which "function" we need to pass as a "callabck" function
//next callback is "boilWater"

//callback hell
startMachine(() => {
    boilWater(() => { //boilWater says that I print the "2.waterBoiled" and then I will call the bext "callback"
        addCoffeePowder(() => { //addCoffeePowder is also expecting one callback
            pourInCup(() => {//"pourInCup" is also saying the same thing that aftrt 2 seconds I will pour the cup and then will call the next"callback" which is "serveTheCoffee"
                serveCoffee(() => { //"serveCoffee" is also doing the same thing that give tme the "callback" or whatever the "arrow function" that you are giving to me, I will pass it to main "serveCoffee" function.Then "serveCoffee" will be executed.which will "serve" the "coffee after 1 second" and whatever the "arrow" function we have passed that will be executed
                    //here we dont have any next function so we are justv print message
                    console.log('coffee is ready....enjoy it.....')
                })
            })
        })
    })
})

/**
 * here what we have done
 * her we have managed that every task is taking few seconds of time 
 * because we can not expect that machine is immediately started 
 * we say that we will start the machine 
 * It will take around 2 seconds of time 
 * and then water is not boiled 
 * It will take around 3 seconds to boil the water
 * and the same way we havw written the other functions as well
 * so every task is taking some time so its a very nice example 
 * 
 * now think like, all the above functions are available on our webpage 
 * printThelogo, showTheFooter, showTheMenuItem, loadTheImages...etc -- number of task that we perform on the webPage
 * then i load the webPage like we enter "abc.com/amazone.com"
 * then all the functions are internally calling the callbacks and then they are taking their own time to display on the page 
 * 
 * but above code is complex and looks ugly as well
 * this is ugliest way of writing the code
 * this very old way of writing the callback functions in the js  
 * this is alos called pyramid of doom /callback hell
 * and we will never use this practically in cypress/playwright or anywhere
 * this is completely gone from the market 
 * this is bad practice to call he callback function
 * in protector (on top of selenium javascript there is wrapper protector ) we did not have mordern js 
 * so we used o code like above 
 * we can commpare above with browser example as well
 * startBrowser->enterTheURL->enterTheUserName->enterThePassword->clickOnTheLoginButton => we used ewrite the code like that 
 * noe imagine that you have to perform 20 task in particular test/application or lets say there are 20 steps to start the machine 
 * then function/steps in the pyramid will increase
 * so this is worst way of writing the chain 
 * it's creating pyramid kind of shape - refer screenshot 4
 * referscreenshot 4
 * I want the result from A then B thenC then D then from E then from F
 * it is so difficult to read and so difficult to debug as well
 * so in mordern javascript we necer uses callback hell
 * 
 * so what do we use?
 */
/**
 * In mordern javascript we use "callback with promises"
 * we use the "callback with promises" to improve the code here
 * bnefore starting with promises lets take one more example 
 */

/**
 * give me the user information after 4 seconds...how will you get that?
 * refer screenshot 6
 */
function getUserData(callback) {
    /**
     * whenever we click on my profile on amazon,xomato then it will take some time to fetch the information then to display it 
     * because browser does not store anything 
     * we will call the api then db  -> then data will come in JSON/xml or any formate then we will parse it 
     */
    console.log('fetching user from server/db...');
    setTimeout(() => {//setTimeout will help me to create a delay here. this whole block will be delayed by the seconds we provide  
        console.log('fetching user from server/db...');
        let user = { //assume that his user object is coming from db
            id: '101',
            name: 'Vaibhav',
            email: 'vai@gmail.com',
            role: 'SDET 3',
            city: 'Delhi'
        };
        //assume that above user object is coming from db
        //after that use that above object in callback
        callback(user);
    }, 5000)
}

//how we will call tha above function now
getUserData((user) => { //getUserData says that give me the "callback" -> callback means arrow function and in that callback function are passing "user" 
    console.log('user received...');
    console.log(user);
    console.log(user.id, user.name);
})



/**
 * Notes from chatGPT
displayUser passes the function itself.
displayUser() immediately executes the function and passes its return value.



getUserData() is responsible for getting the data.
Callback is responsible for deciding what to do with the received data.
 */


function getUserData(callback) {

    setTimeout(() => {

        let user = {
            name: 'Vaibhav',
            role: 'SDET 3'
        };

        callback(user);

    }, 5000);
}


getUserData((user) => {

    console.log(user.name);
    console.log(user.role);

    // Validation
    if (user.role === 'SDET 3') {
        console.log('Test Passed');
    }

});

console.log("To check the delay time");
/** 
 * delay time is just for  this "callback(user);" or whatever we write inside "getUserData(callback)" function?
 * The delay is applied to whatever code we write inside the setTimeout() callback function, not to the entire getUserData() function.
*/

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


/**
OP
Immediately
Step 1
Step 4


After 4 seconds
Step 2
Step 5
Vaibhav
Step 3
 */


/**
 * The important thing is:
- Step 1 executes immediately.
- setTimeout() schedules its callback for later.
- Step 4 executes immediately because JavaScript doesn't wait.
- After approximately 4 seconds, the code inside setTimeout() starts executing.
- callback(user) executes as part of that block.
- Step 3 executes immediately after the callback finishes.


One important distinction:

The delay is not specifically for callback(user). It is for the entire function passed to setTimeout().
 */

/**
 * here when we have one normal callback then we don't have any issue but when we have long chain then this approach become complex
 * in order to acheive coffee we need to write sequance which will start creating pyramid and its very difficult to undersatnd the pyramid
 * so how to overcome this problem 
 * to overcome this problem we need start using "promises"
 */

/**
 * now we have understtod the concept of the callback with the setTimeout
 * we have undoorstood the concept of the callback hell
 * for 1 function we are not getting any issue 
 * but when we need to perform n number of task by using callback chain then it will become complex /willbecome pyramid of doom
 * so how to overcome above problem? -> to overcome above problem we have to start using the "Promises"
 * everything is connected 
 * without understanding callback hell/chain we can not understand the promises 
 */