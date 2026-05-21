//multiply array elements

const arr=[2,3,4];
let multi=arr.map(x=>x*2);
console.log(multi);


//OR
const arr=[2,3,4];
let multi=arr.map(myFunction);

function myFunction(value){
return value*2;
}
console.log(multi);