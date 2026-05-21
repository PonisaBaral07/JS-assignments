//calculate and print the sum of array

const arr=[5,10,15];

let sum=0;
for(let i=0;i<arr.length;i++){
sum=sum+arr[i];
}
console.log(sum);

//or

const array=[5,10,15];
let sum=0;
array.forEach(myFunction);

function myFunction(){
    sum+=arr[i];
}
console.log(sum);

//OR

const array=[5,10,15];
let sum=0;
array.forEach(value=>sum+=value);
console.log(sum);