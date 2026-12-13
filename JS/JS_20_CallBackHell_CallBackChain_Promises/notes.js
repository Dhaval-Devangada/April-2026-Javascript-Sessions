/**
 * Why JS is supporting callbacks?
 * JS is a single thread application
 * JS is a asynchonous application
 * what does above mean? [https://naveenautomationlabs.com/opencart/index.php?route=common/home]
 * what does it mean? ==> Open above site
 * And when we land on the home page 
 * Then JS says, 
 * Think like there is no concept of callbacks
 * Then suppose once the logo is there and fully loaded then after "search" section will appear/starts to load
 * Once "search" is loaded then after we will load the "cart" and "account" icon
 * then after we will load other images 
 * 
 * so above is synchronous or asynchronous?
 * suppose on the page 100 images / elements are available
 * and the 1st image is taking 2-sec to load 
 * after 2 seconds - it will take 3 seconds to load "2nd image/search box"
 * then it will take other 2 seconds to load the 3rd image 
 * after that it will take anther 2/4 seconds to load 4th image/element
 * Will out website work like above - NO - Then it will take a lot of time to load the full website /entire page 
 * So above is synchronous process [one by one] 
 * 
 * We want asynchronous.
 * asynchronous means 
 * we say that 
 * You load the particular logo and move on 
 * immediately/parallely start loading "search field" and "my account" and "cart" logo
 * evrything is in parallel mode/asynchronous mode
 * every element can take their own time, but JS will not wait for 1 element to load it fully.
 * every element is getting loaded on the page in the asynchronous mode
 * synchronous means sequencely, it is coming.
 * in synchronous mode every page will take a lot of time 
 * so thats why callback function is coming into the picture
 * JS says okay you load the specific page/carousel/image 
 * once it is loaded then JS says give me a callback  - i will come back and display this [page/carousel/image]
 * same thing goes for the footer as well, once your footer is ready to be displayed , you give me a callback - then i will display on the particular page 
 * so like this when JS performs for all the action which are performing on web[ FF, chrome] then in that case those elements will be loaded at the same time and not the sequantially , thsats why callback will help me 
 * and as a developer callback will help me to implement webpage, or to load the entire page asynchronous way and not the synchronous way
 * otherwise what will happen that if we have 1000 products and one product is taking 1 second then 1000 products will take 1000 seconds to load the entire page and uder will be fruested, because application will be very very slow and application may crash also
 * so thats why inbuilt feature is available in js which is callback.
 *
 */

/**
 * Refer screenshot - 2
 * Now lets think about with respect to PW
 * we go to registration page 
 * we want to enter all the data [firstname,lastname,email,telephone,password,click on continue...etc]
 * So we will fill above details in sequantial way or parallel way?
 * parallell way means, you enter last name, firstname and parallaley "click on continue" button as well
 * so PW can click on "continue" button without entering "firstname" and "lastname" as well
 * so in that case we won't be able to submit the form.
 * so thats why here we wants all the actions to be performed in sequantial way
 * if want to write "async steps" then we need to write "asynce await"
 */

/**
 * So when we work from automation point of view, that time we need to make sure that all the steps are going in sequential way
 * but as a web developer point of view, they need to make sure that all the elements are getting loaded at the same time
 */