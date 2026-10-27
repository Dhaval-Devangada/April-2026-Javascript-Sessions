/**
 * Program - 2 
 */

function testing(callback) { //we can give any name to "callback" fun. here we have given "callback" name //for the callback function we don't need to write parenthesis ()
    console.log('hello');
    callback(); //how to call a "callback" function, by function name and followed by perenthesis "callback()"
}

function print() {
    console.log('hello world');
}

/**
 * so till now 2 different functions we have created 
 * 1 is testing and 2nd is print
 * 
 * now we will say that i want to call the "testing" function
 * now the "calling part" will start
 */

//1. Here we are passing the proper function
//calling part: call by passing the function
testing(print);// we just need to supply the name of the function
//above we are calling the function so we don't need to supply the body.

/**
 * so if we visulize the diagram 
 * we can say that "print" function will be given to callback
 * then we can say that "callback = print = function print(){ console.log('hello world')}"  -refer screenshot 1
 * 
 * so when testing function get executed then
 * first - 'hello' will be printed 
 * then 
 * callback function will be called - which is - print()
 */

/**
 * initially there were two indepedent function [testing(), print()]
 * then we are passing calling the "tesing" function and passing the "print" function
 * here we are passing the "print()" function , so "print()" is a callback function
 * 
 * here instead of "callback", we can give any name
 * we are giving "callback" - because its an universal name here / it looks nice /easy to remember
 */


console.log('====================================');

let coding = function doCoding() {
    console.log('I am coding.....');
}

//2.calling testing function by passing function expression
//calling the testing function by passing the coding function - so here "coding" function is the "callback" function
testing(coding); //callback = coding = function doCoding(){....} => refer screenshot 2


console.log('====================================');
//testing function is expection what - testing() says that give me some function
//it means when you call the function - you have to give the function name

//3. calling testing function by passing another anonymous function
//can we write like below - we are passing the anonymouse function - because anonymouse is also a function and it does not have any name 
testing(function () {
    console.log('i am running');
})
//so now here entire "anonymouse function" which we have created as a parameter - that will be given to callback => refer the screenshot 3 

console.log('====================================');
//4. calling testing function by passing arrow anonymous function
testing(() => {
    console.log('hello arrow js');
})
//entire arrow function will be given to "callback"
//so what is the value of the callback "callback = () => { console.log('hello arrow js');})" => refer screenshot 4

/**
 * so total we have 4 ways. so which one we should prefer or all are good?
 * in PW or Cypress we must have seen the 4th way [by passing arrow anonymouse function]
 * people prefer 4th way, because it is so easy to supply
 * because we don't need to create any name for the arrow function - directly supply the function - that's it 
 */
/**
 * if you remember in the MAP fun we have seen the concept of "callback"
 */

console.log('===========================');
let num = [1, 2, 3, 4];
num.map((n) => n * 2)
// "map" is a normal function we are calling by passing the arrow function
//so "(n) => n * 2" is our callback function
console.log('===========================');

/**
 * To understand the callback example better, let's take another example 
 */

let addition = (a, b) => a + b; //here we have arrow fun and "add" is a expression name
let t1 = addition(100, 20);
console.log(t1);//30

console.log("=============================");

//but instead of doing above, lets design one calculator functionality
//there are total 4 functionalities
//belwo 4 are the 4 arrow functions with the function expression name, we have created 

//internal features of calculator - these features we are not exposing to anyone
let add = (a, b) => a + b;
let sub = (a, b) => a - b;
let mul = (a, b) => a * b;
let div = (a, b) => a / b;

//now lets create one generic function : helper function : utility function

//calculotor fun says that , you give me any "callback" function/any function name  
// => i will store it in "callback" variable and then 
// =>will perform some action  => then will execute the "callback" function
//but here we are saying that along with the "callback" fun, please give me the two numbers as well on which we want to perform operation
//so basically we have created the one generic function/utility/helper function
//user facing function : user will use this particular function : calculator
//this calculator funcion says- you give me any function name - i will execute it for you - give me the values as well
function calculator(callback, a, b) {
    console.log('doing the calculation...');
    return callback(a, b); // we need to return from calculator so that is why we have added "return"
    //our arrow func , add/sub... will automatically return
}

//now user wants to use this calculator:
//user says I don't know what us "add/sub/mul/div" functions and how those functions are working internally, I only understand calculator
let r1 = calculator(add, 10, 20); //mapping => callback = add = (a,b) =>a + b;  //refer screenshot - 5
console.log(r1);

//we don't need to call add/sub/mul/div everytime
//we just need to call calculator everytime
r1 = calculator(sub, 100, 90);
console.log(r1);

r1 = calculator(mul, 100, 20);
console.log(r1);

r1 = calculator(div, 100, 20);
console.log(r1);

/**
 * so what is the advantage of this, from the user point of view 
 * don't you think that when we design the real time application/real time calculator we want to create
 * then what is add/sub...etc - they are our internal feature of a particular calculator
 * 
 * then after that we are creating one user facing function
 * total functions
 * 4 anonymouse function
 * user facing function [user will just understand that, this is the calculator function, i don't bother about the internal mechanisam of the calculator]
 * 
 * so from user point of view and for developer - it is easy to write the code
 * user is also happy that he us not confused with so many methods
 * tomorrow we can create more functions as well [percantage func/memory func]
 * n numbers of features we can create in the background as a developer
 * user will see only and only calculator fun
 * 
 * so don't you think that this is the batter way of writing the code
 * instead of writing the 100 of methods and exposing all those methods to the user
 * as a developer if want to change any function then we can do it easily
 * its kind of similar to an abstration kind of thing in java
 * 
 * no one is saying that you have to use this feature
 * but this is another way of writing the code, when we create the utilities, you think about 
 * 
 * PW utility : perform action
 * so what kind of action you will perform
 * click()
 * fill()
 * getText()
 * screenshot()
 * 
 * so as a callback, we just give the functionality and then on the basis of that, it will start calling them
 * 
 * in other programming language we don't have these kind of thing, so thats why people get scared
 */

function printing(callback) {//callback=printing()  //this looks like expression name "callback" is a expression name and arrow function is our function
    console.log('hello printing');
    callback(100);
}

printing((num) => {
    console.log('hello....', num);
})
//how to pass the value in callback - for that refer screenshot no - 10 

console.log("=============================");
//refer screenshot- 16
function printing(callback) {//callback=printing()  //this looks like expression name "callback" is a expression name and arrow function is our function
    console.log('hello printing');
    callback(100, 200);//this is hard coded , we can pass as a parameter as well. so that user can passs the data
}

printing((num1, num2) => {
    console.log('hello....', num1 + num2);
})

/**
 * we can pass anykind of function(normal function,function expression,anonymous function,arrow anonymous func)
 */

console.log("======================================");

//can pass multiple callback function ? - YES
//refer screenshot number - 12
function finding(callback1, callback2) { //here we are giving 2 callbackfunction, so when we call this func, at that time we need to pass two callback function
    console.log('doing something...');
    callback1();
    callback2();
}

function coding() {
    console.log('hello coding');
}

function writing() {
    console.log('hello writing');
}

finding(coding, writing);//finding function is expecting 2 callbacks
//so there is no limitation, you can pass n number of parameters as a callback
//you can pass n numbers of values with the call back as well


console.log("=====================================");
//example from webautomation point of view
//refer screenshot no - 13
//internal function
function click(element) {
    console.log('click on ...', element);
}

//usefacing function
function performAction(callbackAction, element) {//element could be xpath, css 
    console.log('do this action');
    callbackAction(element);
}

performAction(click, 'loginButton')

//above kind of feature we can use in in the PW for the utility purpose
//n number of features  and n numbers of actions we can perform [click, getText, senKeys func]
//and then we can create one greneric function/user facing function
//user just need to supply just action name and whatever the other parameter we want to supply
//one single function will perform each and every action - like we did for the calculator


console.log("======================================");
//refer screenshot - 14 and 15 and 17
function getUserDetails(callback, userObj) {//one argument is arrow fun,and another is object
    console.log('getting user details...');
    callback(userObj);
}

//always remember that arrow fun is the best usecase with the callbacksy
//because arrow func is so easy to supply, you just create the arrow and supply, thats why PW,Cypress, Postman everywhere you will see the arrow func
//calling part:
getUserDetails((user) => {
    console.log(user);
}, { name: "Komal", age: 30 })
/**
 * Howmany parameters we are passing? - 2 parameters
 * 1st - before parameter => arrow function - this will be given to "callback" - value of "callback" is entire arrow function
 * 2nd - after comma ==> object - this will be given to object - in the heap one object will bne created and it will be referrd by "userObj"
 */
/**
 * parameters could be anything
 * callbacks give you the flexiability so that you don't need to create so many functions for that
 * callback can be used as a parameter
 * like other programming languages, you don't need to create so many functions, and keep calling it one by one 
 * here even if you don't want to do use callback then you can avoid that 
 * 
 * we can do the destructuring as well
 */

/**
 * 
 * function
 * callbacks
 * 
 * -next chapter
 * 
 * asychronys programming with "setTimeout"
 * then
 * callback hell
 * To imporove the "callback hell" they have introduces the - promises
 * Promises
 * To imporove the "promises" they have introduces the - async-await
 * 
 * above is he right sequance to understand the concepts
 */


console.log("======================================");
//example from API automation point of view

function get() {
    console.log('get');
}

function post() {
    console.log('post API');
}

function put() {
    console.log('put API');
}

function deleteCall() {
    console.log('delete API');
}

/**
 * We don't want to expose above 4 methods to the USER
 * We will create "UserFacing" function here
 * "UserFacing" says what?
 * "performAPICall"
 *
 */

function performAPICALL(callback) {//when someone is calling this func - then they need to give callback func
    callback();
}

//first perform get call
performAPICALL(get); //later on with "get" call - we can do "n" number of things [json payload or whatever]
performAPICALL(post);//then perform post call
performAPICALL(put);//then perform put call
performAPICALL(deleteCall);//then perform delete call

//user just supply which API i want to call - user don't bother about internal structure on the API call/method
//so this is the advantage that you can easily / one time efforts for the generic utility that we have to create as a function and those function we can supply to the userfacing function
//so here user is also happy and from developer point of view, we don't need to write n number of things/functions
//we can give above example in the interview - for the callback 

/**
 * while writing the callback always draw the diagram
 * inside the object we can implement the callback as well
 * 
 * can we write the "user facing function" without function keyword - YES [we can user function expression,arrow function,anynomous function]
 * but generally for user facing function we write the "function" keyword and "arrow function" is always used as a parameter
 * for 90% of the cases - we always use the "function" keyword for the userfacing function
 * but when we supply as a parameter then we supply without "function" keyword 
 */

/**
 * 
 * advantage of callback fun
 * Refer the calculator example 
 * also check how we design the calculator in the JAVA and how we design it here
 * suppose we are designing calculator
 * in java we create the switch case and then we pass the parameter /cases and based on that we do our calculation
 * so suppose if in the feature somthing changes, then we need to do changes in the switch case
 * but here in JS
 * we create seprate methods for the calculation
 * so if in the feature somthing changes,then we don't need to change anything in the userFacing function , we just need to change internal methods 
 * so this the biggest strength of callback function
 * we can create one generic function, which can do n number of task for me 
 * 
 * login functionality
 * what type of login you want?
 * authentication login
 * SSO login
 * username-password login
 * single sign on login 
 * supply the function name
 * 
 * we will have the sdeprate fun for all the diff kind of logins
 */

/**
 * Always diagram in the callbacks
 * always write the function expression in the callbacks
 */