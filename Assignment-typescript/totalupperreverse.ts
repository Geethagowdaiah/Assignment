let sentence: string= "Java programming is fun and challenging";
let words:string[]=sentence.split(" ");
//let totalwords:string[]=sentence.split("");
console.log("total number of words:",words.length);
//console.log("total number of words counting the space:",totalwords.length);
//let reversesentence:string=words.reverse().join("");
//console.log("reverse the sentence without space:", reversesentence);
let reversesentence1:string=words.reverse().join(" ");
console.log("reverse the sentence with space:", reversesentence1);
let uppercasesentence: string="";
for(let i=0;i< words.length; i++){
let word=words[i];
uppercasesentence += word.charAt(0).toUpperCase()+word.slice(1) + " ";
}
console.log("Sentences with first letter uppercase:",uppercasesentence.trim());
