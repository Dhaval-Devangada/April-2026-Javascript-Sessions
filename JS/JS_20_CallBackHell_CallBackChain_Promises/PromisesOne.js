/**
 * Program - 4
 */

/**
 * now we will write the "promise object" inside the function
 * what does it mean?
 * It means that whenever someone call below function then it will return the "Promise object"
 */
function getUserInfo(userId) {
    return new Promise((resolve, reject) => { //whenever we create "Promise" class object then we need to supply wo parameters (resolve,reject) ans start with the arrow function
        console.log('Fetching the use data for user you are supplying...', userId);

        //now we are introducing "setTimeout" also because obsealy when we fetch the user then it will take sometime
        setTimeout(() => { //execute the "setTimeOut" block after 4 seconds
            if (userId <= 0) {
                reject('invalid user ID...204 No content')
            }
            else {
                //before resolving let's create user object
                let user = {
                    id: userId,
                    name: 'Shipra',
                    city: 'Pune'
                };

                resolve(user)
            }
        }, 5000);//i have given you 5 seconds, in 5 sdeconds either you deliver(resolve) or not deliver(reject) thats it 
    })
}

getUserInfo(-1)   //this function is returning the "Promise" and "Promise" will always return either "resolve/rejection"
    .then((user) => { //then means promise is giving us the resolve
        console.log(user);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log('close the db connection');
    })

//try with userId = 101 and userId= -1

/**
 * so what kind of programming we are doing it here
 * this is called the asynchronous programming concept  
 * so now whenever we are introducinig the "Promises" with the "setTimeout". it means we are doing the asynhronous 
 * coffee machine example was also asynhronous
 * Promises is easy
 * but callback is the base for everything 
 * if we don't understand the arrow func, anonymous func then we won't be able to understand the callback
 * if you won't understand the callback then you won't understand the "callback hell"
 * and if you won't understand the "callback hell" then you won't understand the need of "Promises"
 * 
 * in PW we have below kind of function
 * click - returning - Promises [either i clicked or not]
 * fill - returning - Promises [either i fill the text or not]
 * textConent - returning - Promises [either i got the text or not]
 * goTo(url) -  returning - Promises [either i url is launched or not]
 * 
 * above all the function are returning what? - Promises
 * almost 90% of the methods in PW are returning the Promises (resolve/rejected)
 * 
 * there are couple of things we will see in next chaper
 * what if i don't want to reject?
 * what if i only want to resolve?
 * it is mendetory to write the rejection - NO
 * 
 * then we will try to improve the callback hell with the Promises as well
 * 
 */
/***
 * what do you mean by Promises?
 * I promise something to perfome some task
 * there are 3 stage of the promises
 * Pending - after pending it will decide
 * resolved - resolve with data [my order is complted and i got the delivery]
 * rejection - rejection with the error [why are you rejecting it, why my order is not fullfilled]
 */
/**
 * and who is calling the "resolve" and "rejected"?
 * are we really calling them?
 * No 
 * Promise object is already creatd 
 * we are just calling the object reference name
 * we don't need to supply and "resolve" and "reject"
 * javascript/node js will automatically call these two function, we don't need to anything 
 */
/**
 * there is no pending function 
 * if we take above function then which part will be considered as "pending state"
 * this => console.log('Fetching the use data for user you are supplying...', userId);
 */
/**
 * resolved and rejected are internally binded with/internally getting called with "then" and "catch" respectely
 * js/node js automatically understand when we write the "Promise" that we will need "then" and "catch"
 * 
 * in Promise first parameter is always "resolved" and second is "reject"
 * we can write any name instead of "resolved" and "reject"
 */

/**
 * in PW click() is returning "Promise"
 * but generally after clicking we don't do anything 
 * so in PW, do we need to use "then" or "catch" after clicking()? - NO - so its a Promise without anything.
 * locator().click();
 * so click() function says that I will resolve but I will not give you anything.
 * and it does not make any sense as well
 * 
 * but lets take another PW function
 * textContent()
 * textContent() is giving us the Promise with the String -> then we have to store it in the string variable and then print it.
 * so if it is returning the string then we should "then" and "catch"? - No - that is also not needed 
 * because "then & catch & finally" are outdated features => outdated means that those features are also inhanced in the js
 */

/**
 * so what has happned here
 * first they have introduced the "callback" here  - they did not like it 
 * after that they have introduced the Promises - Promises are amazing - people are still using it 
 * but to improve the Promises they have introduces the - Promises with async-await
 * 
 * it means that textContent() is returning me string with the promise , so what we will do , we will write "await"
 * let header = await textContent()
 * it means that, hey you are giving me the Promise, so let me "await" and then we will store it in the variable
 * so like this we will do it in PW
 * so in PW we don't need to write ".then/.catch/.finally" also. these are just for our undersatnding
 * so in mordern JS, we will use "async await" concept
 * 
 * we can write the code with ".then/.catch/.finally" also also but it will become very ugly and so many lines of code we need to write.
 * for every single "click()" we need to write code like ".then/.catch/.finally" this - NO
 * that is not right way 
 * so they have simplified it with "async await" and because of that syntax will look very simple 
 * 
 * here in "promise" we have used above 
 * there we have added the "5 seconds" time manually 
 * but with the "await" - inbuilt wait mechanisam is there - YES exactly
 * thats a meaning of Promise
 * that I promise you that i will click on it but i will take some time
 * so we can say that/thats why this is called the  "Promises with wait"
 * click() - Promises with wait (30 sec)
 * i am not able to click then I will give an error
 * 
 * so in PW they have implemented every promises with the proper wait, thats why we say playwright is having auto wait feature as well
 * and thats why we don't have any implicit or explicit wait in playwright 
 * so can we customize the wait? - YES
 * in PW we have 30 seconds of default wait but we can customize it as well.
 * 
 */
/**
 * here our function is returning the "promise" thats why we can see the ".then/.catch/.finally" options after the "getUserInfo"
 * with the normal return like "number/string", we won't be able to see those options 
 * .then will be called when the "resolved" part is executed
 * .catch will be called when promse is rejected
 * .finally will always be executed, dosen't matter - promise is resolved /rejected.
 */

/**
 * async-await is just improved concept of "Promises" but we can write the code with the "legasy" code or "legasy Promises" concept as well
 * if something is giving us Promises then we can use the .then/.catch/.finally
 */
/**
 * we are passing only one argument 
 * Promise constructor is taking 1 argument 
 * and inside that constructor, logic of "resolved and rejected" is written
 * resolve and reject are kind of functions and we are passing it to constructor like simple variable, so 
 * is there any logic written to convert these varibale to functions? - YES
 * so when JS create he object of "new Promise" then "resolve and reject" functions will be called by the JS automatically
 * node js will call the "resolve" and "reject" function when the "taks" is resolved and "rejected"
 */

/**
 * we can directly jump to PW. we can not skip these topics
 * js is slightely wierd but we need to complete these topic
 * function expression
 * arrow func
 * anonymous func
 * callbacks
 * callback hell
 * promises
 * async-await
 * 
 * without above concepts we won't be able to create our own utilities.
 * we can remember PW methods like , click(), textContent() but what if tomorrow we have to create our own utility then we really need to understand above concepts
 * and at the time of interview people will judge you based on the above concepts
 * people are bother about your fundamentals
 * no one will ask that how to take a screenshot.
 * once you know then every is simple
 * so please revise
 * PW is not easy if you don't understand above concept but it's very easy if you undestand these concepts
 */