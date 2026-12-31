// Do numbers ko variables mein store karna
var num1 = 3;
var num2 = 5;
// Dono numbers ko jama (add) karke naye variable mein rakhna
var sum = num1 + num2;
// Result ko browser screen par show karna
document.write("Sum of " + num1 + " and " + num2 + " is " + sum);
// ================= QUESTION 2 =================
var num1 = 3;
var num2 = 5;
var sub = num1 - num2;
var mul = num1 * num2;
var div = num1 / num2;
var mod = num1 % num2;
document.write("Subtraction of " + num1 + " and " + num2 + " is " + sub + "<br>");
document.write("Multiplication of " + num1 + " and " + num2 + " is " + mul + "<br>");
document.write("Division of " + num1 + " and " + num2 + " is " + div + "<br>");
document.write("Modulus of " + num1 + " and " + num2 + " is " + mod + "<br><br>");
// ================= QUESTION 3 (a to h) =================
// a. Declare a variable
var a;
// b. Show value after declaration
document.write("Value after variable declaration is: " + a + "<br>");
// c. Initialize the variable with some number
a = 5;
// d. Show initial value
document.write("Initial value: " + a + "<br>");
// e. Increment the variable
a++;
// f. Show value after increment
document.write("Value after increment is: " + a + "<br>");
// g. Add 7 to the variable
a = a + 7;
// h. Show value after addition (tasveer mein yeh hissa aadha kata hua hai)
document.write("Value after addition is: " + a + "<br>");
// Pichlay steps (a se h tak)
var num;
document.write("Value after variable declaration is " + num + "<br>");
num = 5;
document.write("Initial value: " + num + "<br>");
num++;
document.write("Value after increment is: " + num + "<br>");
num = num + 7;
document.write("Value after addition is: " + num + "<br>");
// i. Decrement the variable
num--;
// j. Show value after decrement
document.write("Value after decrement is: " + num + "<br>");
// k. Remainder after dividing by 3
var remainder = num % 3;
// l. Output the remainder
document.write("The remainder is: " + remainder + "<br><br>" );
// Ek ticket ki qeemat variable mein store karein
var ticketPrice = 600;
// 5 tickets ki total cost calculate karein
var totalCost = ticketPrice * 5;
// Browser mein output show karein
document.write("Total cost to buy 5 tickets to a movie is " + totalCost + "PKR");
// --- Question 5: Multiplication Table ---
var num = 4;
document.write("Table of " + num + "<br>");
document.write(num + "x1=" + (num * 1) + "<br>");
document.write(num + "x2=" + (num * 2) + "<br>");
document.write(num + "x3=" + (num * 3) + "<br>");
document.write(num + "x4=" + (num * 4) + "<br>");
document.write(num + "x5=" + (num * 5) + "<br>");
document.write(num + "x6=" + (num * 6) + "<br>");
document.write(num + "x7=" + (num * 7) + "<br>");
document.write(num + "x8=" + (num * 8) + "<br>");
document.write(num + "x9=" + (num * 9) + "<br>");
document.write(num + "x10=" + (num * 10) + "<br><br>");
// --- Question 6: The Temperature Converter ---
// a. Store a Celsius temperature into a variable
var celsius = 25;
// b. Convert it to Fahrenheit & output
var fahrenheitResult = (celsius * 9 / 5) + 32;
document.write(celsius + "°C is " + fahrenheitResult + "°F<br>");
// c. Now store a Fahrenheit temperature into a variable
var fahrenheit = 70;
// d. Convert it to Celsius & output
var celsiusResult = (fahrenheit - 32) * 5 / 9;
document.write(fahrenheit + "°F is " + celsiusResult + "°C");
// --- Question 7: Shopping Cart ---
var priceItem1 = 650;
var priceItem2 = 100;
var qtyItem1 = 3;
var qtyItem2 = 7;
var shippingCharges = 100;
var totalCost = (priceItem1 * qtyItem1) + (priceItem2 * qtyItem2) + shippingCharges;
document.write("<h1>Shopping Cart</h1>");
document.write("Price of item 1 is " + priceItem1 + "<br>");
document.write("Quantity of item 1 is " + qtyItem1 + "<br>");
document.write("Price of item 2 is " + priceItem2 + "<br>");
document.write("Quantity of item 2 is " + qtyItem2 + "<br>");
document.write("Shipping Charges " + shippingCharges + "<br><br>");
document.write("Total cost of your order is " + totalCost + "<br><br>");
// --- Question 8: Marks Sheet ---
var totalMarks = 980;
var marksObtained = 804;
var percentage = (marksObtained / totalMarks) * 100;
document.write("<h1>Marks Sheet</h1>");
document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage + "%");
// --- Question 9: Currency in PKR ---
var totalPKR = (10 * 104.80) + (25 * 28);
document.write("<h1>Currency in PKR</h1>");
document.write("Total Currency in PKR: " + totalPKR + "<br><br>");
// --- Question 10: Arithmetic in Single Expression ---
var num = 5;
var result = ((num + 5) * 10) / 2;
document.write("<h1>Arithmetic Sequence</h1>");
document.write("Result: " + result + "<br><br>");
// --- Question 11: Age Calculator ---
var currentYear = 2016;
var birthYear = 1992;
var age1 = currentYear - birthYear;
var age2 = age1 - 1;
document.write("<h1>Age Calculator</h1>");
document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br>");
document.write("Your Age is: " + age1 + "<br>");
document.write("They are either " + age2 + " or " + age1 + " years old<br><br>");
// --- Question 12: The Geometrizers ---
var radius = 20;
var pi = 3.142;
var circumference = 2 * pi * radius;
var area = pi * radius * radius;
document.write("<h1>The Geometrizer</h1>");
document.write("Radius of a circle: " + radius + "<br>");
document.write("The circumference is: " + circumference + "<br>");
document.write("The area is: " + area + "<br><br>");
// --- Question 13: The Lifetime Supply Calculator ---
var snack = "chocolate chip";
var currentAge = 15;
var maxAge = 65;
var perDay = 3;
var totalSnacks = (maxAge - currentAge) * perDay;
document.write("<h1>The Lifetime Supply Calculator</h1>");
document.write("Favourite Snack: " + snack + "<br>");
document.write("Current age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + perDay + "<br>");
document.write("You will need " + totalSnacks + " " + snack + " to last you until the ripe old age of " + maxAge);
