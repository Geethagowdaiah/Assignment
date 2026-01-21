function isPrime( n ){
    if (n<=1){
        return false;
    }

for (let i=2;i<=n/2;i++){
    if (n%i===0){
        return false;

    }

}
return true;
}
let number =1;


if (isPrime(number))
{
    console.log(number+" is prime number");
    
}
    else{
        console.log(number+ " is not prime number");
    }

