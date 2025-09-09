function myName() {
    console.log("My name is Dennis");
}
myName();

function returnMyName() {
    return "Dennis";
}
console.log(returnMyName());
const nameResult = returnMyName();
console.log(nameResult);

const expressMyName = function () {
    return "Hello Sam";
}
console.log(expressMyName());

const myNameArrow = () => {
    console.log("Hey you!!");
}
myNameArrow();

const myArrowWithReturn = () => {
    return "Hey, my name is Sarah! 😍";
}
const myNameArrowWithreturnValue = myArrowWithReturn();
console.log(myNameArrowWithreturnValue);

const returnNameSimplified = () => "Simplified return 😍";
console.log(returnNameSimplified());