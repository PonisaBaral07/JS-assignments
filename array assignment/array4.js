//find maximum value

const arr=[3,5,7,2,8];
let maximum=function maxval(arr){
    return Math.max.apply(null,arr);
}
console.log(maximum(arr));

//OR
const arr=[3,5,7,2,8];
let max=Math.max(...arr);
console.log(max);

//OR
const arr=[3,5,7,2,8]
let max=arr[0];
for(let i=0;i<arr.length;i++){
    if(max<arr[i]){
        max=arr[i];
    }
}
console.log(max);