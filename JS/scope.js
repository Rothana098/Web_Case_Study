let globalScope = "I'm a global guy";

const showScope = () => {
    let localScope = "I'm local";
    console.log(localScope);
    console.log(globalScope);
}

// console.log(localScope); // error

showScope();