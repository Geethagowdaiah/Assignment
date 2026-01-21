
//primitive data types 
//1. Number --- can store number and number with decimal or without decimal it should be wright inside the quote 

let num=1233;// number with the decimal is understand 
let floatnum=123.34;
console.log(typeof num);
console.log(typeof floatnum);
//2. string 

//3. boolean >>> true or false 
let isjavascriptfun =true; 
console.log(typeof isjavascriptfun);
//4. undefined 
let undefvar;
console.log(typeof undefvar);
//5. null 
let nullVar =null; 
//6. symbol 


// Non - primitve data type 
//1. object ---object represent a collection  of key-value  pairs 
let empDetails={
    empid :101,
    empname:" geetha ",
    havingVisa: true,
    address: {
        city:"bangalore",
        zipcode: 101,
        state: "Karnataka",
        country: "India"

    }

}
//
//Print employe name 
console.log(empDetails.empname);
//print 
console.log(empDetails.address.zipcode);
// print whole employee data 
console.log(empDetails);

//Array>> collection of group data 
let fruit =["apple","mango","banana"];
let fruitvalue =["apple", 60, "mango" ,160, "banana",90];
let fruitpriceandAvailablity=["apple", 60, true, "mango", 160, true, "banana", 90, true];

console.log(fruit[1]);
console.log(fruitvalue[3]);

// Home work 
//Function
