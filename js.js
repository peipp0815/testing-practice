function capitalize(str) {
  if (str && typeof str === "string") {
    return str[0].toUpperCase() + str.slice(1);
  } else {
    return str;
  }
}

function reverseString(str) {
  if (typeof str === "string") {
    return str.split("").reverse().join("");
  } else {
    return str;
  }
}

class Calculator {
  add(num1, num2) {
    if (typeof num1 === "number" && typeof num2 === "number") {
      return Number(num1) + Number(num2);
    } else {
      throw new Error("Not a number");
    }
  }
  subtract(num1, num2) {
    if (typeof num1 === "number" && typeof num2 === "number") {
      return num1 - num2;
    } else {
      throw new Error("Not a number");
    }
  }
  divide(num1, num2) {
    if (typeof num1 === "number" && typeof num2 === "number") {
      return num1 / num2;
    } else {
      throw new Error("Not a number");
    }
  }
  multiply(num1, num2) {
    if (typeof num1 === "number" && typeof num2 === "number") {
      return num1 * num2;
    } else {
      throw new Error("Not a number");
    }
  }
}

export { capitalize, reverseString, Calculator };
