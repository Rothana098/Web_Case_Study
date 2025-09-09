let greeting = 'Hello';
let myName = " Bob";

// let str3 = new String('Hey');

// console.log(str3);

let fullGreeting = greeting + myName;

console.log(fullGreeting);

let fullGreetingTemplateLiteral = `${greeting} ${myName}`;
console.log(fullGreetingTemplateLiteral);

let text = "JavaScript is awesome";
console.log(text.length);
console.log(text.charAt(0));
console.log(text[0]);
console.log(text.toUpperCase());
console.log(text.toLowerCase());

const subStrResult = text.substring(0, 4);
console.log(subStrResult);
const sliceResult = text.slice(0, 4);
console.log(sliceResult);

console.log(text.indexOf("is"));
console.log(text.includes("awesome"));
console.log(text.startsWith("Java"));
console.log(text.endsWith("awesome!"));

const newText = text.replace("JavaScript", "Python");
console.log(newText);

let spliteWords = text.split(" ");
console.log(spliteWords);

const joinedWord = spliteWords.join("-");
console.log(joinedWord);

let spacedText = "     Hello World!     ";
console.log(spacedText);
console.log(spacedText.trim());
console.log(spacedText.trimStart());

console.log('First line \nsecond line \n3rd line');
console.log("hello my name is \"Bob\"");

const isEquals1 = "HELLO" === "hello";
const isEquals2 = "HELLO" == "hello";

console.log(isEquals1);
console.log(isEquals2);

const isEquals3 = "5" === 5;
const isEquals4 = "5" === 5;

console.log(isEquals3);
console.log(isEquals4);