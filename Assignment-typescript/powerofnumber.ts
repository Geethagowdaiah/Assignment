function pow(x:number,n:number):number{
    let result = 1; 
    if (n> 0){
        for(let i= 1; i<=n; i++){
      result=result * x;

    }

}
else if(n<0)
{
    for(let i=n; i<0; i++){
        result=result*n;
    }
result=1/result;
}

return result;
}

//console.log(pow(2,2));
console.log(pow(2,-2));