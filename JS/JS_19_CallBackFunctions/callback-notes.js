/**
 * Program - 1
 */

/**
 * callback 
 * most confusing topic in js
 * lot of people strugle, because its different from other programming languages 
 * callback feature/functionalities we will be using everywhere in the PW also
 * first we need tot understand callback, because without callback we won't be able to understand concept of "Promises"
 * without callback we won't be able to understand concept of "async/await" also
 * PW is all about [PW framework, PW features] everything or for every almost line, we have to use this kind of concept here.
 */

/**
 * callback - name it self says the meaning of callback - call me back 
 * callback - is a kind of function
 * callback - so whenever we are calling a function by passing a function
 * 
 * so far what kind of function we have seen
 * we can call a function by passing a value - call by value
 * we can call a function by passing a reference/object reference - call by reference 
 * so third one is 
 * we can call a function by passing a another function
 * 
 * It means, if there is a function like function1(){}
 * and in that function we are passing another function - function2
 * 
 * so 
 * function1(function2){
 * }
 * 
 * so what is callback here - function1 or function2?
 * function2 - we are passing as an  parameter/as an argument, we are passing 
 * so this "function2" will be called as a "callback" function
 * 
 * "function1" is a normal function 
 * and that normal "function1" has another function as a parameter.
 * so that "function2" is called as "callback" function.
 * 
 * why it is called "callback" function?
 * function1(function2){
 *  it says, fine
 *              you do something here...whatever you want to do 
 *              but after sometime once your work is done 
 *              then 
 *              call the function2 which is our callback function
 *              function2();
 *              
 *              and then after that
 *              you continue....your work
 *              thats it
 * 
 * }
 * 
 * 
 * there is another posibility as well
 * function1(function2){
 *  it says, fine
 *              you don't do anything  here
 *              call the function2 first/directly which is our callback function 
 *              function2();
 *              
 *              and then after that
 *              you continue....your work
 *              that's it
 * 
 * }
 * 
 * so you can call the callback function after doing something or you can call directly as well
 * this is the simple basic defenation of the callback function
 * 
 * now let's see the syntaxwise then we will see the usecases as well
 */

/**
 * callback animation
 * https://claude.ai/public/artifacts/76438295-4807-45e3-9ed9-4ebf45e9fa61
 */