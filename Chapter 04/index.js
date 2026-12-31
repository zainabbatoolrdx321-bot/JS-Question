var firstName, age, city;
var legal1 = "myName";
var legal2 = "age1";
var legal3 = "$price";
var legal4 = "_total";
var legal5 = "user_name";
var illegal1 = "1name";
var illegal2 = "my-name";
var illegal3 = "my name";
var illegal4 = "var";
var illegal5 = "@city";
document.write("<h2>Rules for naming JS variables</h2>");
document.write("Variable names can only contain letters, numbers, $ and _.<br>");
document.write("For example $my_1stVariable<br>");
document.write("Variables must begin with a letter, $ or _.<br>");
document.write("For example $name, _name or name<br>");
document.write("Variable names are case sensitive.<br>");
document.write("Variable names should not be JS keywords.<br>");
document.write("<h3>5 Legal Variable Names</h3>");
document.write(legal1 + "<br>");
document.write(legal2 + "<br>");
document.write(legal3 + "<br>");
document.write(legal4 + "<br>");
document.write(legal5 + "<br>");
document.write("<h3>5 Illegal Variable Names</h3>");
document.write(illegal1 + "<br>");
document.write(illegal2 + "<br>");
document.write(illegal3 + "<br>");
document.write(illegal4 + "<br>");
document.write(illegal5 + "<br>");



