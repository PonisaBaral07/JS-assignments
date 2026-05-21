//filter numbers greater than 10

const arr=[5,12,7,14,3];

let great=arr.filter(myFunction);

function myFunction(value){
    return value > 10;
}
console.log(great);