// test case 1>>> launch the URL 
/*lunch the chrome browser
Enter the Url 
Login 
*/

/*
function launchapplication(browser, url){
console.log("lunch the browser "+ browserName);
console.log("navigateto url"+url);
console.log("application lunched successfully");
}
launchapplication("chrome","https://www.google.com/");
*/
//Date
let CurrentDate=new Date();
//Current Year
console.log(CurrentDate.getFullYear());
//current month
console.log(CurrentDate.getMonth());
//current date 
console.log(CurrentDate.getDate());
//hours
console.log(CurrentDate.getHours());
//minute
console.log(CurrentDate.getMinutes());
//seconds
console.log(CurrentDate.getSeconds());
//milli seconds 
console.log(CurrentDate.getMilliseconds());

//Map

let employeeMap =new Map();
employeeMap.set("emp id", 101);
employeeMap.set("empname", "geetha");

console.log(employeeMap.get("empname"));
console.log(employeeMap);
/*
//Set 
let uniquenumber= new Set();
uniquenumber.add(10);
*/
//Symbole
