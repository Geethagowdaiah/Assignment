let rows1:number=5;

for (let i=1;i<=rows1; i++){
    let line ="";
    for(let j=1;j<=rows1-i; j++){
        line += " ";

    }

for(let k=1; k <=(2*i-1);k++){
    line+="*";
}
console.log(line);
}

//lower half diamond
for (let i=rows1-1;i>=1; i--){
    let line = "";
    for(let j=1;j<=rows1-i; j++){
        line += " ";

    }

for(let k=1; k <=(2*i-1);k++){
    line+="*";
}
console.log(line);
}