//find common elements

const arr1 = [1, 2, 3];
const arr2 = [2, 3, 4];

let common = arr1.filter(value => arr2.includes(value));

console.log(common);