let colors = ["Red", "Green", "Blue"];
console.log("Original colors:", colors);

colors.push("Orange");
console.log("After push('Orange'):", colors);

colors.pop();
console.log("After pop():", colors);

colors.unshift("Purple");
console.log("After unshift('Purple'):", colors);

colors.shift();
console.log("After shift():", colors);

let moreColors = ["Yellow", "Cyan"];
let allColors = colors.concat(moreColors);
console.log("Combined colors (allColors):", allColors);

let someColors = allColors.slice(1, 4);
console.log("Sliced colors (someColors):", someColors);

let blueIndex = allColors.indexOf("Blue");
console.log("Index of 'Blue' in allColors:", blueIndex);

let notFoundIndex = allColors.indexOf("Magenta");
console.log("Index of notFoundIndex");