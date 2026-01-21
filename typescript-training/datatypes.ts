/* primitive data */
//Number --- with or without decimals 
let marks:Number=98;
let percentage:number=99.9;
console.log("marks:", marks);
//String -- collection of the test data 
let studentname:string="Geetha";
console.log("Student name is:", studentname);
let studentname1:string ='n';
console.log("Student name is:",studentname1);
//Boolean --nit specify the result of the condition
  
let visaStatus:boolean=true;
//t isstatus:boolean='false';
console.log("visa status:",visaStatus);


//union types (|)--- can store more than two data types 
let empaddress: string|number;
empaddress= 'mysore';
empaddress=20000;
console.log("employee address :", empaddress);
//Undefined
let empSalary:undefined|number;
empSalary=400;
console.log("employee salary:", empSalary);
//null
let emprole: null |string;
emprole=null;
emprole="tester";
console.log("employee role is: ",emprole);

//Non - promitive data type 
//Array
let fruit : string[]=["apple", "Mango"];
//uit.push= bannana;
console.log("fruit list is :", fruit);let fruitsDetails:(string | number)[]=["Apple", 100 ,"Mango", 200];
console.log("fruits list with price is : ", fruitsDetails);

//objects : 

interface empDetail2
{
    empid: number,
    empname: string,
    havingVisa: boolean,
    address:{
        city: string,
        zipcode: number,
        state: string,
        country: string,
    }


}

let empDetail2={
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
console.log("Employee details:", empDetail2.empname);
//tuples are defined with the data types withe the specific order 
let address1:[string,number]=["geetha", 100];
console.log("address is ", address1);
//function
function lunach(browsername:string, url:string):void{
console.log(" launch the browser is " +browsername);
console.log( "URL  is displyed: " +url);

}

//any>>> without  using any datatype as an specification for the values 