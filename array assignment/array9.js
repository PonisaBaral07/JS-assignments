//remove duplicates
const arr=[1,2,2,3,4,4,5];
let newarray = [];
for(let i=0;i<arr.length;i++){
    if(!new.includes(arr[i])){
        new.push(arr[i]);
    }
}
console.log(newarray);
  

//OR
 const arr=[1,2,2,3,4,4,5];

 let newarr=[...new Set(arr)];
 console.log(newarr);