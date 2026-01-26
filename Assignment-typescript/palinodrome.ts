/* A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all
non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include
letters and numbers.
Given a string s, return true if it is a palindrome, or false otherwise.
*/

function isPalindrome(s:string):boolean{
    let change=s.replace(/[^a-z0-9]/gi,"").toLowerCase();// string remove the non-alphanumeric characters and converting all uppercase letters into lowercase
    return change===change.split("").reverse().join("");
}
//console.log(isPalindrome("malayalam"));
console.log(isPalindrome("A man, a plan, a canal: Panama"));

//Simple Palindrome 
function ispalindrome(s:string):boolean{
    let reverse =s.split("").reverse().join("");
    return s ===reverse;
}
console.log(isPalindrome("malayalam"));