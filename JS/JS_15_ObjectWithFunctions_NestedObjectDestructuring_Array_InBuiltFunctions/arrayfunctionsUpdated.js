/**
 * Program - 3 
 */


//1. push: add the element to the end of the array
//"length" property will tell you "length" of the array
let numPush = [1, 2, 3, 4, 5];
console.log(numPush.length);// 5

/**
 * "length" is a property or method?
 * if you mouse hover then you will come to know - it's property
 * if it a "function" then we would have written "length()" - with the paranthesis we need to call the method.
 * 
 * all the arrays will be considered as an object. It will be stored inside the heap memory
 * "length" property is a part of our object
 * so here 
 * we have one object inside the heap which has values [1,2,3,4,5,length]
 * and that object is referred by "numPush" reference variable which is inside the stack
 */

/** how to add value in the array? */
let pushReturn = numPush.push(100);
console.log(numPush);
//100 will be added to the end of the array
//mouserhover on the "push" method and check the return type. 
//"Appends new elements to the end of an array, and returns the new length of the array."
//"push" method returns the new length of the array
console.log(pushReturn); //"6" is the new length of the array.

/**
 * Suppose we have product array in PW then after we want to add one more product in the cart 
 */

//2. pop: remove the last element
let numPop = [1, 2, 3, 4, 9];
let popE1 = numPop.pop(); //pop() = Removes the last element from an array and returns it. If the array is empty, undefined is returned and the array is not modified.

console.log(numPop);
console.log(popE1);

let popE2 = numPop.pop();
console.log(numPop);
console.log(popE2);

let popE3 = numPop.pop();
console.log(numPop);
console.log(popE3);

//pop() will remove exactly the last element.
//what will be the return of the pop? -> It will give you what exactly you have removed. It will not give you the length of the array.

//3.unshift: add element to the beginning of the array: 
let cartUnshift = ['imac', 'samsung', 'iphone', 'macbook'];
console.log(cartUnshift);//before applying unshift()
cartUnshift.unshift('mackbook air');// add one macbook air to the beginning
console.log(cartUnshift);
//usecase: in backend we can use this method for "adding the prodcut" to the cart [in the cart latest product appears first]

/**
 * Are push(),pop() and unshift() are doing what?
 * are they changing the existing array/are they impacting existing array? - YES, so because of that these are called MUTATOR functions/methods or Mutator operation
 * It means they will change the existing array
 * If we apply any method (push(),pop(),unshift()) on any array then it is changing the existing array but it is not creating copy of the array
 * 
 * Mutator operation will change the existing array and will not create/make the copy of the array
 *
 */

//4.shift() will always removes the first element from the array.
let cartShift = ['imac', 'samsung', 'iphone', 'macbook'];
let test = cartShift.shift(); //Removes the first element from an array and returns it. If the array is empty, undefined is returned and the array is not modified.
console.log(test);
console.log(cartShift);
//usecase: in backend we can use this method for "removing the first prodcut/oldest product" from the cart 


//5. splice: it will add/remove/replace the value from anywhere in the array 
//splice will perform n number of things in the array
//it will add the value anywhere in the array
//it will remove the value from anywhere in the array
//it will replace the value from anywhere in the array

let cartSplice1 = ['imac', 'samsung', 'iphone', 'macbook'];
//cart.splice()// this is created just to check suggestions. just remove the whole bracket and again add bracket so that you can see all the suggestions(make sure that your cursor is in between )
cartSplice1.splice(0, 0, "Naveen"); // "Naveen" will be added at the starting and rest of things will stay as it is. why because we have given starting index as 0
//1st parameter - staring index - we have written '0' - 0th index is imac
//2nd parameter - delete count[that how many elements you want to delete] - we have written '0' - it means that don't remove anything from the elements
//3nd parameter - elements that you want to add -our starting index is 0 - so elements will be added in the begning - we have written "Naveen" - so naveen will be added in the begning 
console.log(cartSplice1); //[ 'Naveen', 'imac', 'samsung', 'iphone', 'macbook' ]

/**
 * There are total two suggestions will apeears quickley after you write () after the "splice"
 * 
 * 1st suggestion
 * (method) Array<string>.splice(start: number, deleteCount?: number | undefined): string[] (+1 overload)
 * 1st parameter [start: number] - splice method says tell me the starting index form where you want to start
 * 2nd parameter [deleteCount?: number] - tell me the delete count - it means how many elements that you want to delete
 * 
 * suppose i say,  i don't want to delete anything, so in that case what should we write - 0 ==> [0,0] [0 means i don't wanto to delete any element]
 * 
 * 2nd suggestion
 * splice(start: number, deleteCount: number, ...items: string[]): string[]
 * 
 * 1st parameter [start: number] - splice method says tell me the starting index form where you want to start
 * 2nd parameter [deleteCount?: number] - tell me the delete count - it means how many elements that you want to delete
 * 3rd parameter ...items: string[]- tell me that how many elements that you want to add 
 */

/**
 * Let't create the formula which will help me to write any kind of functionalities
 * so spilice method says give me the "starting index" 
 * so ==> splice(starting index
 * then it says tell me the "delete count"
 * so  ==> splice(starting index, deleteCount
 * then it says tell me the "item(s)" // because we can add more than 1 values using splice method 
 * so  ==> splice(starting index, deleteCount, items(s))
 * 
 */


//we can add multiple values as well - check below example
let cartSplice2 = ['imac', 'samsung', 'iphone', 'macbook'];
cartSplice2.splice(0, 0, 'Naveen', 'tom');
console.log(cartSplice2);

//now, delete one element and add one more element 
let cartSplice3 = ['imac', 'samsung', 'iphone', 'macbook'];
cartSplice3.splice(0, 1, 'cannon');// remove "imac" and put "cannon" overthere // from the 0th index immediately remove the first elemnt after that add cannon overthere
console.log(cartSplice3);//[ 'cannon', 'samsung', 'iphone', 'macbook' ]

//instead of 1 if we write 2 then 2 elements will be deleted
let cartSplice4 = ['imac', 'samsung', 'iphone', 'macbook'];
cartSplice4.splice(0, 2, 'cannon');
console.log(cartSplice4);

//now go to starting index and don' delete anything and don't add anything 
let cartSplice5 = ['imac', 'samsung', 'iphone', 'macbook'];
cartSplice5.splice(0, 0);
console.log(cartSplice5);//no change //[ 'imac', 'samsung', 'iphone', 'macbook' ]

//now start from 2nd position, delete 1 guy and then add 'cannon' there
let cartSplice6 = ['imac', 'samsung', 'iphone', 'macbook'];
cartSplice6.splice(2, 1, 'cannon');
console.log(cartSplice6);

/**
 * splice operaiton is impacting existing array or not? - YES
 * because from the exising array, we are doing what? what kind of operation we are performing?
 * we are performing manipulation within the same array 
 * add/ remove /replacing
 */

//now start from 0, in delete count write "cart.length", and add cannon over there
let cartSplice7 = ['imac', 'samsung', 'iphone', 'macbook'];
cartSplice7.splice(0, cartSplice7.length, 'cannon'); //cart.length will give you what? ==> length of the array => ultimately length of the array is also a number
//so it means remove every thing from 0th index and  up to the length and then add "cannon" there
console.log(cartSplice7);//[ 'cannon' ]

//go to the length of array, delete 1 element and then add "cannon"
let cartSplice8 = ['imac', 'samsung', 'iphone', 'macbook'];
cartSplice8.splice(cartSplice8.length, 1, 'cannon');
console.log(cartSplice8); //[ 'imac', 'samsung', 'iphone', 'macbook', 'cannon' ]
/**
 * refer - screenshot 5
 * In above example length is 4 
 * as per splice formula
 * go to up to the length which is 4 
 * and on 4th index we don't have anything
 * we want to delete element on 4th index but on 4th index we don't have anything so it won't remove anything
 * it will just add "cannon" over there
 */

//go to the length-1, delete 1 element and then add "cannon"
//refer screenshot 6
let cartSplice9 = ['imac', 'samsung', 'iphone', 'macbook'];
cartSplice9.splice(cartSplice9.length - 1, 1, 'cannon'); // cart.length-1 means 3rd position
console.log(cartSplice9);//[ 'imac', 'samsung', 'iphone', 'cannon' ]
/**
 * so what exactly above operation is 
 * go to last element and replace the "mackbook" with "cannon" - REPLACING
 */

let cartSplice10 = ['imac', 'samsung', 'iphone', 'macbook'];
cartSplice10.splice(2, 0, 'mouse') //go to 2nd index, don't remove anything and then add "mouse" => "mouse" will be added before the "iphone"
console.log(cartSplice10);

let cartSplice11 = ['imac', 'samsung', 'iphone', 'macbook'];
cartSplice11.splice(0, -1, 'cannon'); //go to 0th index, don't remove anything and then add "cannon" => "cannon" will be added before the "imac"
console.log(cartSplice11);//[ 'cannon', 'imac', 'samsung', 'iphone', 'macbook' ]
//According to JavaScript's splice() behavior, a negative deleteCount is treated as 0.

let cartSplice12 = ['imac', 'samsung', 'iphone', 'macbook'];
cartSplice12.splice(-1, 0, 'cannon'); //go to "-1th" index[which is "mackbook"], don't remove anything and then add "cannon" => "cannon" will be added before the "mackbook"
console.log(cartSplice12);//[ 'imac', 'samsung', 'iphone', 'cannon', 'macbook' ]
//-1 means the last element/position from the end.
/**
 * splice(start, deleteCount, item) always inserts the new item at the start index and pushes the element already at that index (and everything after it) one step to the right.

Here is what happens step by step:

-1 is a negative start index, so JavaScript converts it to length + (-1), which is 4 - 1 = 3.
Index 3 holds 'macbook'.
deleteCount is 0, so nothing is removed.
'cannon' is inserted at index 3, and 'macbook' shifts to index 4.
 */


//what is the return of the splice?
//if you have deleted anything then "splice()" will return the deleted element 
//return is not that important here


//6. slice: slice means simple copy paste 
//slice() is very similar to substring()
let cartSlice1 = ['imac', 'samsung', 'iphone', 'macbook', 'keyboard']; //index 0 - to - 2 [total 5 elements are there]
//do the slicing and tell me that, from where you want to start and where you want to ends 
//slice() will return a copy of the section of the array
let newCartSlice1 = cartSlice1.slice(0, 2);//starting from 0th index -> go to 1st index but don't include 2nd index
console.log(newCartSlice1); // [ 'imac', 'samsung' ]

/**
 * slice(start?: number, end?: number): string[]
 * (method) Array<string>.slice(start?: number | undefined, end?: number | undefined): string[]
 * 
 * Returns a copy of a section of an array. ==> it means i will give you the new array after the slicing
 * For both start and end, a negative index can be used to indicate an offset from the end of the array.
 * For example, -2 refers to the second to last element of the array.
 * 
 * whenever you are doing slice operation then
 * starting index will be included and "ending index" will be excluded
 * 
 * in school we used to have inclusion and exclusion 
 * "(" - this is inclusion
 * "]" - this is exclusion
 * 
 * (0,5] - include 0 and exclude 5
 */

//what if we write out of bound index?
//in below example we have applied slice operaion from 0 to 10 but here we don't have 10 elements 
let cartSlice2 = ['imac', 'samsung', 'iphone', 'macbook', 'keyboard'];
let newCartSlice2 = cartSlice2.slice(0, 10); //[ 'imac', 'samsung', 'iphone', 'macbook', 'keyboard' ]
console.log(newCartSlice2);
//here we don't have 10 elements so output is whole array
//remember here it won't give us undefine or null or array index or nothing
//because no values are there  - so they will not give us anything
//so it does no make any sense to use 10 index

//if we say just strat from 0 and don't write end index
let cartSlice3 = ['imac', 'samsung', 'iphone', 'macbook', 'keyboard'];
let newCartSlice3 = cartSlice3.slice(0); //there is no exclusion value - so it will include up to the last element
console.log(newCartSlice3);//[ 'imac', 'samsung', 'iphone', 'macbook', 'keyboard' ]
//if you don't give end index - then it will go up to the length of the array. it will consider everyhing here.
//slice operation will not impact the existing array - it will always create new array. so slice is not MUTATOR 

let cartSlice4 = ['imac', 'samsung', 'iphone', 'macbook', 'keyboard'];
let newCartSlice4 = cartSlice4.slice(2); //there is no exclusion value - so it will include up to the last element
//start from 0 then - then it will go up to the length of the array. it will consider everyhing from 2nd index
console.log(newCartSlice4);//[ 'iphone', 'macbook', 'keyboard' ]


//slicing will work on the negative index also
//negative  index is not about the range, negative index is about the asking the last values
//if we write "-1" then what will be the output?
//-1 means last 1 value
let cartSlice5 = ['imac', 'samsung', 'iphone', 'macbook', 'keyboard'];
let newCartSlice5 = cartSlice5.slice(-1);
console.log(newCartSlice5);//[ 'keyboard' ]

//in javascript negative index starts from the last element
//slice last two elements
//-2 means last 2 values
let cartSlice6 = ['imac', 'samsung', 'iphone', 'macbook', 'keyboard'];
let newCartSlice6 = cartSlice6.slice(-2);
console.log(newCartSlice6);//[ 'macbook', 'keyboard' ]

//in below example we have -2 which means last 2 values
//and -5 means,positive 5 - we need to look on right hand side - as we used to do in math
//so from "keyboad" [which is -1 ] - we need to look/find positve 5 index on the right side - which does not exist
let cartSlice7 = ['imac', 'samsung', 'iphone', 'macbook', 'keyboard'];
let newCartSlice7 = cartSlice7.slice(-2, -5); //start from -2 and go upto +5[positive five]
console.log(newCartSlice7);//[]

/**
 * The result `[]` is correct, but the reason in the comment is wrong. Negative indexes in `slice()` They are counted **from the end** of the array and converted to normal indexes using `length + negativeIndex`.

With `length = 5`:

- start `-2` → `5 + (-2)` = **3** (`'macbook'`)
- end `-5` → `5 + (-5)` = **0** (`'imac'`)

So `slice(-2, -5)` is the same as `slice(3, 0)`.

```
index:    0        1          2         3          4
        'imac', 'samsung', 'iphone', 'macbook', 'keyboard'
 -5 ->   ^
 -2 ->                                  ^
```

`slice()` copies from the start index up to, but not including, the end index, moving left to right. 
Here the start (3) is already **after** the end (0), 
so there is nothing to copy and it returns an empty array. `slice` never goes backwards.

A suggested rewrite of the comment:

```javascript
//-2 is converted to index 3 (length + -2) and -5 is converted to index 0 (length + -5)
//so it becomes slice(3, 0) - start is after end, and slice always moves left to right, so the result is an empty array
```

For comparison, `slice(-4, -2)` works because it converts to `slice(1, 3)`, where start is before end, so it returns `[ 'samsung', 'iphone' ]`. For a negative range, the first number must point to a position **to the left** of the second one.
 */


let cartSlice8 = ['imac', 'samsung', 'iphone', 'macbook', 'keyboard'];
let newCartSlice8 = cartSlice8.slice(-4);//give me the last 4 values  , HERE LENGTH IS 5 so (5-4)=1
console.log(newCartSlice8);//[ 'samsung', 'iphone', 'macbook', 'keyboard' ]

//so negative index will slice give you the last two/three/four elements like that
//and if you give range with negative index then it will give you empty array
//negative  index is not about the rage, negative index is about the asking the last values
//lets say, you are desiging library system and from that library give me the last two books

//if you pass the negaive values and those values are within the range then it will give us the eligible values 
let cartSlice9 = ['imac', 'samsung', 'iphone', 'macbook', 'keyboard'];
let newCartSlice9 = cartSlice9.slice(-4, -2); //start index(length 5 -4 = 1) end index(length 5 -2=3) ==>(1,3)
// on -4 we have "samsung" and on -2 we have "macbook"
console.log(newCartSlice9);// [ 'samsung', 'iphone' ]
//but to acheive the output , its batter to write the positive range

//7. Reverse: it will reverse the entire array here
let cartReverse = ['imac', 'samsung', 'iphone', 'macbook', 'keyboard'];
cartReverse.reverse()//Reverses the elements in an array in place. This method mutates the array and returns a reference to the same array.
console.log(cartReverse);//here we are printing the same cart - so reference will not change
//Reverses the elements in an array in place. This method mutates the array and returns a reference to the same array.
//mutate means - it will change the existing array
//why it is not recomonded to use the "reverse()" directly?- because it will change the original array
//some developer has reversed it and othe developers are using the same "cart", so what exactly they will get?
//they will get the updated reverse array - but other developers don't want reverse array
//that is the problem with the reverse() - thats why js guys always recomanded to use a loop in order to reverse, instead of using the reverse
//because it will mutate the array - mutate means - change the exisiting array

//8. indexof : give me the index of the specific element 
//indexOf will always return a number
//Returns the index of the first occurrence of a value in an array, or -1 if it is not present
let cartIndexOf1 = ['imac', 'samsung', 'iphone', 'macbook', 'keyboard'];
let index1 = cartIndexOf1.indexOf('imac');
console.log(index1);

let cartIndexOf2 = ['imac', 'samsung', 'iphone', 'macbook', 'keyboard'];
let index2 = cartIndexOf2.indexOf('macbook');
console.log(index2);

//if something is not available then it will give you "-1" not undefine. it its available then it will give you position of that element
let cartIndexOf3 = ['imac', 'samsung', 'iphone', 'macbook', 'keyboard'];
let index3 = cartIndexOf3.indexOf('dhaval');//'dhaval' is not there in above array
console.log(index3);//-1

let cartIndexOf4 = ['imac', 'samsung', 'iphone', 'macbook', 'keyboard'];
let index4 = cartIndexOf4.indexOf()
console.log(index4);

//what if there are duplicate elements ? (suppose there are two imac)
let cartIndexOf5 = ['imac', 'samsung', 'iphone', 'imac', 'macbook', 'keyboard'];
let index5 = cartIndexOf5.indexOf('imac')//1st occurrence of imac //this will start from the 0th position and once the "imac" is found then it will return the index
console.log(index5);

//in the array dublicates are allowed so we really want to know the position of the second imac - that is 2nd occurance of the imac
//this very famous interiew question
//2nd occurance of the imac
//then how to solve the above problem
let cartIndexOf6 = ['imac', 'samsung', 'iphone', 'imac', 'macbook', 'keyboard'];
let index6 = cartIndexOf6.indexOf('imac', 1)
console.log(index6);
/**
 * indexOf(searchElement: string, fromIndex?: number): number
 * searchElement - tell me which element are you looking for 
 * fromIndex?  - this is not mendetory to pass , tell me from where you want to start the counting
 */
/**
 * in above example, don't you think that "from index" which is "1" is hard coded value?
 * we don't want to write "1". it should find the "2nd imac" automatically by using dynamic formula
 * refer below example for soluation/formula
 */
// find the 1st occurance of "imac" then "add + 1" - so js will start from the 1st index 
let cartIndexOf7 = ['imac', 'samsung', 'iphone', 'imac', 'macbook', 'keyboard'];
let k7 = cartIndexOf7.indexOf('imac')//1st occurrence of imac //this will start from the 0th position and once the "imac" is found then it will return the index
console.log(k7);
let p7 = cartIndexOf7.indexOf('imac', k7 + 1)//k+1 means start from 1st 
console.log(p7);

console.log('-----------------------');

//what if we have 3 "imac" in the array and we want to find position of "3rd" imac
let cartIndexOf8 = ['imac', 'samsung', 'iphone', 'imac', 'macbook', 'keyboard', 'imac'];
let k8 = cartIndexOf8.indexOf('imac')//1st occurrence of imac //this will start from the 0th position and once the "imac" is found then it will return the index
console.log(k8);

//2d occurrence of imac:
let p8 = cartIndexOf8.indexOf('imac', k8 + 1)//k+1 means start from 1st 
console.log(p8);//3

//3rd occurrence of imac:
let q8 = cartIndexOf8.indexOf('imac', p8 + 1);
console.log(q8);

console.log('=======================================');

//find that 3rd occurrence of imac in on which position 
let cartIndexOf9 = ['imac', 'samsung', 'iphone', 'imac', 'macbook', 'keyboard', 'imac'];
let elementIndex9 = 0;
for (let i = 0; i < cartIndexOf9.length; i++) {

    if (cartIndexOf9[i] === 'imac') {
        elementIndex9 = i;
    }

}
console.log(elementIndex9);

console.log('=======================================');
//below will give you the index of each and every imac
let cartIndexOf10 = ['imac', 'samsung', 'iphone', 'imac', 'macbook', 'keyboard', 'imac'];
let i10 = 0;//1,4,7
while (i10 < cartIndexOf10.length) {
    let p = cartIndexOf10.indexOf("imac", i10)
    console.log(p); //0,3,6
    i10 = p + 1  //1,4,7
}

//after last "imac" if we have anything then it will give us "infinite" loop
let cartIndexOf11 = ['imac', 'samsung', 'iphone', 'imac', 'macbook', 'keyboard', 'imac', 'tom'];
let i11 = 0;
while (i11 < cartIndexOf11.length) {
    let p = cartIndexOf11.indexOf("imac", i11)
    console.log(p);
    i11 = p + 1
}
//to resolve above problem we need to break the loop
let cartIndexOf12 = ['imac', 'samsung', 'iphone', 'imac', 'macbook', 'keyboard', 'imac', 'tom'];
let i12 = 0;
while (i12 < cartIndexOf12.length) {
    let p = cartIndexOf12.indexOf("imac", i12)
    if (p == -1) break;
    console.log(p);
    i12 = p + 1
}


console.log('=======================================');

//9.lastIndexOf
//we also have method for "lastIndex"
let cartLastIndexOf = ['imac', 'samsung', 'iphone', 'imac', 'macbook', 'keyboard'];
let j = cartLastIndexOf.lastIndexOf('imac');
console.log(j);

/**
 * Questions
 */
//what if we write the negative delete count
//negative value means we don't want to delete anything
let cartQ1 = ['imac', 'samsung', 'iphone', 'imac', 'macbook', 'keyboard'];
cartQ1.splice(0, -2, "cannon");//on the 0th positin "cannon" will be added and nothing will be deleted as the "deletecount" is negaive
console.log(cartQ1);
//so all negative count will be considered as - 0 delete count / i don't want to delete anything
//on splice , second parameter is just "number" and not an index   

let cartQ2 = ['imac', 'samsung', 'iphone', 'macbook', 'keyboard'];
let newCartQ2 = cartQ2.slice(-2, 4);//[ 'macbook' ] //-2 index = macbook and 4th index=keyboard - we don't include ending index 
console.log(newCartQ2);


let cartQ3 = ['imac', 'samsung', 'iphone', 'imac', 'macbook', 'keyboard'];
let newCartQ3 = cartQ3.slice(-2, 4);//[] //-2 index = macbook and 4th index=imac - we don't include ending index 
console.log(newCartQ3);
//its batter to avoid negative index in the ranges
//if you want to access last elements in that case only you should use negative index

//i don't want to change existing array and then i want to push/pop element from the array
//just create a copy of the array and change that copied array
let numCopy = [1, 2, 3, 4, 5];
let myNum = [...numCopy]
myNum.unshift(12);
console.log(myNum);
