// --- Question 1: Pre & Post Increment/Decrement ---
var a = 10;
document.write("Result:<br>");
document.write("The value of a is: " + a + "<br>");
document.write("................................................<br><br>");
document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
// --- Question 2: Output & Stage Explanation ---
var a = 2, b = 1;
var result = --a - --b + ++b + b--;
// Step-by-step explanation:
// 1. --a;                  -> a = 1 (value: 1)
// 2. --a - --b;            -> 1 - 0 = 1 (b becomes 0)
// 3. --a - --b + ++b;      -> 1 + 1 = 2 (b becomes 1)
// 4. --a - --b + ++b + b--;-> 2 + 1 = 3 (uses b = 1, then b becomes 0)
document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("result is " + result + "<br><br>");
// --- Question 3: Greet the User ---
var userName = prompt("Enter your name:");
alert("Hello " + userName + "! Welcome.");
document.write("Hello " + userName + "! Welcome.<br><br>");
// --- Question 5: Multiplication Table (Default 5) ---
var tableNum = +prompt("Enter a number for multiplication table:", 5);
if (!tableNum) {
    tableNum = 5;
}
document.write("<h3>Table of " + tableNum + "</h3>");
for (var i = 1; i <= 10; i++) {
    document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
}
document.write("<br>");
// --- Question 6: Subject Marks Sheet (Table) ---
var sub1 = prompt("Enter first subject name:", "English");
var sub2 = prompt("Enter second subject name:", "Math");
var sub3 = prompt("Enter third subject name:", "Urdu");
var totalMarksPerSub = 100;
var obt1 = +prompt("Enter obtained marks for " + sub1 + ":");
var obt2 = +prompt("Enter obtained marks for " + sub2 + ":");
var obt3 = +prompt("Enter obtained marks for " + sub3 + ":");
var per1 = (obt1 / totalMarksPerSub) * 100;
var per2 = (obt2 / totalMarksPerSub) * 100;
var per3 = (obt3 / totalMarksPerSub) * 100;
var grandTotal = totalMarksPerSub * 3;
var totalObtained = obt1 + obt2 + obt3;
var totalPercentage = (totalObtained / grandTotal) * 100;
document.write("<table>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + sub1 + "</td><td>" + totalMarksPerSub + "</td><td>" + obt1 + "</td><td>" + per1 + "%</td></tr>");
document.write("<tr><td>" + sub2 + "</td><td>" + totalMarksPerSub + "</td><td>" + obt2 + "</td><td>" + per2 + "%</td></tr>");
document.write("<tr><td>" + sub3 + "</td><td>" + totalMarksPerSub + "</td><td>" + obt3 + "</td><td>" + per3 + "%</td></tr>");
document.write("<tr><th></th><th>" + grandTotal + "</th><th>" + totalObtained + "</th><th>" + totalPercentage + "%</th></tr>");
document.write("</table>");
