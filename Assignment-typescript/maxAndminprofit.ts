function maxProfit(price: number[]):number{
    let minPrice:number=Number.MAX_VALUE;
    let maxProfit:number=0;

    for(let i=0; i< price.length;i++){
        if(price[i]<minPrice){ 
            minPrice=price[i];
        }
        else{
            maxProfit=Math.max(maxProfit,price[i]-minPrice);
        }
    }

return maxProfit;

}
//const price:number[]=[7, 1, 5, 3,6,4];
//console.log(maxProfit(price));

const price:number[]=[7,6,4,3,1];
console.log(maxProfit(price));