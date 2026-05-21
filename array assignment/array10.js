//create an array with square

const arr=[1,2,3];
let newarr=arr.map(x=>x*x);
console.log(newarr);


//or

const arr=[1,2,3];
let sqarr=arr.map(myFunction)

function myFunction(value){
    return value*value;
}
console.log(sqarr);