let emptyArray = [];

let fruits = ["Apple", "Banana", "Orange"];
let mixedArray = [1, "Hello", true, null];
// console.log(fruits);
// console.log(mixedArray);
console.log("All fruits: " + fruits);
console.log("All fruits: ", fruits);

fruits.forEach(fruit => console.log(fruit));

for(let fruit of fruits) {
    console.log(fruit);
}

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits.length);
console.log(fruits.entries());
console.log(fruits[fruits.length - 1]);
fruits[0] = "Mango";
console.log(fruits);