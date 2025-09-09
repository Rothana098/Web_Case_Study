let numbers = [10, 20, 30];

let doubled = numbers.map(num => num * 3);
console.log(doubled);

for (let num of doubled) {
    console.log(num);
}