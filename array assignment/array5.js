//find manimum value

const arr=[12,4,6,9,1];
let minimum=function minval(arr){
    return Math.min.apply(null,arr);
}
console.log(minimum(arr));

//OR
const arr=[12,4,6,9,1];
let min=Math.min(...arr);
console.log(min);

//OR
const arr=[12,4,6,9,1]
let min=arr[0];
for(let i=0;i<arr.length;i++){
    if(min>arr[i]){
        min=arr[i];
    }
}
console.log(min);