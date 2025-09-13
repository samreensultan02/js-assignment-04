// chap 17-20 Arrays and loop | JAVASCRIPT 

// 1.
var multiArray = [[],[],[]];

document.write("empty multidimensioanal array:" + multiArray,"<br>")

// 2.
var matrix = [
    [0,1,2,3],
    [1,0,1,2],
    [2,1,0,1]
]

document.write(matrix[0]+ "<br>")
document.write(matrix[1]+ "<br>")
document.write(matrix[2]+ "<br>")

// 3.
var numbers = [1,2,3,4,5,6,7,8,9,10];

for (var i=0; i<numbers.length; i++){
    document.write(numbers[i] + "<br>")
}

// 4.
var tableNumber = +prompt("Enter a number for multiplication table:");
var tableLength = +prompt("Enter length of the table:");

var tableArray = [];

for (var i = 1; i <= tableLength; i++) {
    tableArray.push(tableNumber + " x " + i + " = " + (tableNumber * i));
}

document.write("<h3>Multiplication Table of " + tableNumber + "</h3>");
for (var j = 0; j < tableArray.length; j++) {
    document.write(tableArray[j] + "<br>");
}

// 5.
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

document.write("<h3>Fruits List:</h3>");
for (var i = 0; i < fruits.length; i++) {
    document.write(fruits[i] + "<br>");
}

document.write("<br>");
for (var i = 0; i < fruits.length; i++) {
    document.write("Element at index " + i + " is " + fruits[i] + "<br>");
}

// 6.
// a. 
document.write("<h3>Counting:</h3>");
var counting = [];
for (var i = 1; i <= 15; i++) {
    counting.push(i);
}
document.write(counting.join(", ") + "<br><br>");

// b. 
document.write("<h3>Reverse Counting:</h3>");
var reverse = [];
for (var i = 10; i >= 1; i--) {
    reverse.push(i);
}
document.write(reverse.join(", ") + "<br><br>");

// c. 
document.write("<h3>Even:</h3>");
var even = [];
for (var i = 0; i <= 20; i += 2) {
    even.push(i);
}
document.write(even.join(", ") + "<br><br>");

// d. 
document.write("<h3>Odd:</h3>");
var odd = [];
for (var i = 1; i < 20; i += 2) {
    odd.push(i);
}
document.write(odd.join(", ") + "<br><br>");

// e. 
document.write("<h3>Series:</h3>");
var series = [];
for (var i = 2; i <= 20; i += 2) {
    series.push(i + "k");
}
document.write(series.join(", ") + "<br><br>");

// 7. 
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Welcome to our bakery. What do you want to order?");
var found = false;

for (var i = 0; i < A.length; i++) {
    if (A[i].toLowerCase() === userInput.toLowerCase()) {
        alert(userInput + " is available at index " + i + " in our bakery.");
        found = true;
        break;
    }
}
if (!found) {
    alert("We are sorry. " + userInput + " is not available in our bakery.");
}


// 8. 
var B = [24, 53, 78, 91, 12];
var largest = B[0];

for (var i = 1; i < B.length; i++) {
    if (B[i] > largest) {
        largest = B[i];
    }
}
document.write("<h3>Largest number is: " + largest + "</h3>");


// 9. 
var C = [24, 53, 78, 91, 12];
var smallest = C[0];

for (var i = 1; i < C.length; i++) {
    if (C[i] < smallest) {
        smallest = C[i];
    }
}
document.write("<h3>Smallest number is: " + smallest + "</h3>");


// 10. 
document.write("<h3>Multiples of 5 (1-100):</h3>");
var multiples = [];
for (var i = 5; i <= 100; i += 5) {
    multiples.push(i);
}
document.write(multiples.join(", "));