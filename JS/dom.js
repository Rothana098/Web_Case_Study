document.getElementById("main-heading").textContent = "Modified Heading with getElementById";

const firstPara = document.querySelector(".text-paragraph");
firstPara.style.color = "red";
firstPara.style.fontSize = "30px";
firstPara.textContent += "( Modified by JavaScript)";

const allParagraphs = document.querySelectorAll("p");
allParagraphs.forEach(para => {
    para.style.background = "Yellow";
    para.style.padding = "10px";
});

const newParagraph = document.createElement('p');
newParagraph.textContent = "New paragraph added by JavaScript!";
document.body.appendChild(newParagraph);