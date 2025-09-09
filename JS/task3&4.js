let urlString = "https://phegon.com.course?id=12332";

let splitResult = urlString.split("id=");
console.log(splitResult);

const courseId = splitResult[0]
console.log("Course Id Is: " + courseId);

let actualUrl = new URL(urlString);
let courseId2 = actualUrl.searchParams.get("id");
console.log("Course Id Solution B Is: " + courseId2);

function isStrongPassword(password) {
    const isLongEnough = password.length > 6;
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    return isLongEnough && hasLetter && hasNumber;
}

const result = isStrongPassword("lengenough34");
// console.log(result);

function isStrongPasswordB(pwd) {
    return pwd.length > 6 && /[a-zA-Z]/.test(pwd) && /[0-9]/.test(pwd);
}

// console.log(isStrongPasswordB("lengenough34"));
const result2 = isStrongPasswordB("GoodPass1");
console.log("Task 4 solution B test: " + result2);