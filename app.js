// QNo 1 Declare and initialize an empty multidimensional array. 
// (Array of arrays) 

// var arrays = [ [], ];

// Qno 2 Declare and initialize a multidimensional array 
// representing the following matrix:

// var matrix = [ [0,1,2,3],[1,0,1,2],[1,2,0,1] ];
// console.log(matrix[0]);
// console.log(matrix[1]);
// console.log(matrix[2]);

// QNo 3  Write a program to print numeric counting from 1 to 10.
// var num = 1
// for (var num = 1; num <= 10; num++) {
//   console.log(num);
// }

// QNo 4  Write a program to print multiplication table of any 
// number using for loop. Table number & length should be 
// taken as an input from user.

// var table = prompt("Enter table num");
// var range = prompt("Enter table range");

// for(var a = 1; a <= range ; a++){
//     document.write(table, " x ", a ," = ",table*a,"<br>" );
// }

// QNo 5  Write a program to print items of the following array 
// using for loop: 
// fruits = [“apple”, “banana”, “mango”, “orange”, 
// “strawberry”] 
// var fruits = ["apple", "banana", "mango", "orange","strawberry"];
// for(var i = 0 ; i < fruits.length ; i++){
//     console.log(fruits[i]);
// }
// for(var i = 0 ; i < fruits.length ; i++){
//     console.log("Element at ",fruits[i]," is ",fruits[i]);
// }

// Qno 6 Generate the following series in your browser. See 
// example output. 
// a. Counting: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15 
// b. Reverse counting: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1 
// c. Even: 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20 
// d. Odd: 1, 3, 5, 7, 9, 11, 13, 15, 17, 19 
// e. Series: 2k, 4k, 6k, 8k, 10k, 12k, 14k, 16k, 18k, 20k

// document.write("<h2>Counting:</h2><br>");
// for(a = 1 ; a <= 15 ; a++){
//     document.write(a,", ");
// }

// document.write("<h2>Reverse Counting:</h2><br>");
// for(a = 10 ; a >= 1 ; a--){
//     document.write(a,", ");
// }

// document.write("<h2>Even:</h2><br>");
// for(a = 0 ; a <= 20 ; a+= 2){
//     document.write(a,", ");
// }

// document.write("<h2>Odd:</h2><br>");
// for(a = 1 ; a < 20 ; a+= 2){
//     document.write(a,", ");
// }

// document.write("<h2>Series:</h2><br>");
// for(a = 2 ; a <= 20 ; a+= 2){
//     document.write(a,"K ")
// }

// QNo 7 You have an array 
// A = [“cake”, “apple pie”, “cookie”, “chips”, “patties”] 
// Write a program to enable “search by user input” in an 
// array. 
// After searching, prompt the user whether the given item is 
// found in the list or not. Example:

// var items = ["cake", "apple pie", "cookie", "chips", "patties"];
// var user_input = prompt("Welcome to Ahbab sweets. what do you want?");
// user_input = user_input.toLowerCase();
// if(items.indexOf (user_input) !== -1){
//     console.log(user_input + " is available at index " + items.indexOf(user_input) + " in our bakery.");
// }
// else {
//     console.log("We are sorry. " + user_input + " is not available in our bakery.");
// }

// QNo 8  Write a program to identify the largest number in the 
// given array. 
// A = [24, 53, 78, 91, 12].
// var a = [24, 53, 78, 91, 12];
// var largeNum = Math.max(...a);
// document.write("<b>Array items :</b>", a , "<br>");
// document.write("<b>The large Num is :</b>" + largeNum);

// Qno 9 . Write a program to identify the smallest number in the 
// given array. 
// A = [24, 53, 78, 91, 12]

// var a = [24, 53, 78, 91, 12];
// var smallNum = Math.min(...a);
// document.write("<b>Array items :</b>", a , "<br>");
// document.write("<b>The small Num is :</b>" + smallNum);

// QNo 10 Write a program to print multiples of 5 ranging 1 to 
// 100.

// var a = 5 ;
// for( var a = 5 ; a <= 100 ; a += 5){
//     document.write(a, ",");
// }

