/**
 * Program - 1
 */
//now we want to acheive below 
//wait for sometime(4 sec) and then callback - perform some action...
//how to acheive above scenario, how we will wait for 4 seconds 
/**
 * earlier what we were doing
 * call the calculator function ==> give me the value of "a" and "b" and give me the "callback" function
 * then immediately we are printing "doing the calculation"
 * then immediately calling the "callback"
 * 
 * but now what we want is 
 * that i will call the "callback" function after 4 seconds
 * 
 * our goal is that  we want to "callback" after few seconds/specific seconds
 * 
 * how we will acheive above?
 * we have one method
 * we have "thread.sleep()" in java - so do we have similar kind of thing here - to wait for few second then perform the action
 * that function is "setTimeout"
 */

/**
 * setTimeout() function says that you give me 1 arrow function as a parameter , it means you give me one callback function
 * and who will be calling "setTimeout" function - No one - It will be executed automatically.
 * nodeJS will automatically call this "setTimeout" function
 * "setTimeout" fun is having howmany parameters. - Two parameters 
 * 1st parameter is ==> arrow function / callback function
 * 2nd parameter  is ==> seconds [howmany seconds we want to wait for]
 * 
 * what does above parameter says
 * 1st parameter is arrow fuction - so we can say that it's a "callback" function
 * 2nd parameter is seconds - so we can say that our "callback" function will be called after the 4 seconds 
 * we have created the "setTimeout" function below, now who will call that function, this function will be called by "nodeJs" automatically
 * So we just need to run the program and after 4 second 'hello world!!' will be printed
 * we can write any logic instead of 'hello world!!'
 * 
 * conslusion: setTimeout() function will help us to execute the "callback" function after the specified seconds
 * this is not implicit/explicit wait
 */
setTimeout(() => {
    console.log('hello world!!');
})

console.log("=============================================");
/**
 * Another example 
 */

function getData(callback) {
    console.log('getting data from DB');
    //practially is it possible that, the moment you call the function - immediately data is coming from the DB - NO
    //function will call the API - then from API to DB - Query will be created [like select * from / some sql join] will be created internally - then data will be fetched 
    //data will be given to server - then server will prepare the data - it will process the data - then it will be given to WEB application    
    //so it will take sometime  
    //so here after 4 seconds we want to fetch the data 

    setTimeout(() => {
        //get the DATA from API via DB
        callback();
    }, 4000)
};
//how we will read the above function
//function says, give me the data from the DB/whatever - we are giving you the "callback" func
//and that "callback" func will be executed , after the number of seconds we have defined 

//now below we are calling the "getData()" function and that function is expecting "callback".
//so while calling the function we need to supply the "callback"
//so below we calling the function by passing the "callback" function
getData(() => {
    console.log('user data');
});
//so above entire function will be given to "callback"
//the "getting data from DB" will be printed
//then in the "setTimeout" fun we are calling the "callback" func
//so here value of callback is below
//callback  () => {console.log('user data');}
//for above we can say that => callback function is defined by "callback" function expression
//so that function expression will be called after 4000 seconds
//so we can say that print the user data after the 4 seconds

//conclusion: so "setTinmeout" is really helping us to call the "callback" after few seconds - not immediately
//think from the web developer point of view or any task we are performing and not from the automation developer
//to perform the taks , everything will take time
//ordering a pizza - so pizz guy says that - once the pizza is ready then we will call you back - we will notify you on the app - then you come back and then you take your pizza
//when you go to a restaurant - then you order - then you wait for sometime - once the order is ready then they will call you back
//exactly similar kind of thing we are doing in the JS - that hey - do the callback but not immediately - take your time - and once it is ready then please let me know - then i will come and i will execute the "callback"

/**
 * setTimeout() funcion will help me to execute the callback function after specified seconds
 */


/**
 * Enable the debugger on the page after 4 seconds
 * 
 * setTimeout(()=>{
 * },4000)
 * 
 * We write above in console to freze the page 
 * we are calling the arroe function, and arroe function is calling the debugger internally on the page
 * debugger is a browser property
 * 
 */