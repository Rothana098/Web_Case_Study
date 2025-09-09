const greet = (name) => {
    return `Hello ${name}`;
}
const sayHello = greet('Alice');
console.log(sayHello);

const describeSomeone = (name, age, sex, occupation) => {
    return `Your name is ${name} ${age} year old you are a ${sex} your occupation is ${occupation}`;
}

const describeSomeoneWithDefaultOccupation = (name, age, sex, occupation = "Developer") => {
    return `Your name is ${name} ${age} year old you are a ${sex} your occupation is ${occupation}`;
}

const describeJohnResult = describeSomeone("John", 67, "Male", "Teacher");
console.log(describeJohnResult);

const describeMaryResult = describeSomeone("Mary", 39, "Female", "Developer");
console.log(describeMaryResult);

const describeSamResults = describeSomeoneWithDefaultOccupation("Sam", 67, "male", "Teacher");
console.log(describeSamResults);

const describeElizabethResults = describeSomeoneWithDefaultOccupation("Elizabeth", 39, "Female");
console.log(describeElizabethResults);