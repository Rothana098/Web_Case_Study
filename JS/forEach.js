let fruitsArray = ["Apple", "Banana", "Orange", "Mango", "Pear"];

/*
fruitsArray.forEach(function(fruits){
    console.log(fruits);
});
*/

// fruitsArray.forEach(fruits => console.log(fruits));

fruitsArray.forEach((fruits, index) => {
    console.log(`Fruit at index ${index}: ${fruits}`);
});