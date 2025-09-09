let person = {
    name: "Den",
    age: 35,
    isStudent: false
};

const myName = person.name;
const myAge = person.age;
console.log(myName);
console.log(myAge);

for (let key in person) {
    console.log(key);
}

let personKeys = Object.keys(person);
console.log(personKeys);

let personValues = Object.values(person);
console.log(personValues);

let personKeysValues = Object.entries(person);
console.log(personKeysValues);

person.job = "Developer";
console.log(Object.entries(person));

person.age = 38;

delete person.isStudent;

console.log(Object.entries(person));