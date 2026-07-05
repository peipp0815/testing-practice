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

function caesarCipher(str, shift) {
  if (typeof str === "string" && typeof shift === "number") {
    return str
      .split("")
      .map((char) => {
        if (char >= "a" && char <= "z") {
          // Calculate shifted position with wrap-around
          const base = "a".charCodeAt(0);
          const newCharCode = ((char.charCodeAt(0) - base + shift) % 26) + base;
          return String.fromCharCode(newCharCode);
        } else if (char >= "A" && char <= "Z") {
          // For uppercase letters
          const base = "A".charCodeAt(0);
          const newCharCode = ((char.charCodeAt(0) - base + shift) % 26) + base;
          return String.fromCharCode(newCharCode);
        } else {
          // Non-alphabetic characters remain unchanged
          return char;
        }
      })
      .join("");
  } else {
    throw new Error("Not valid input");
  }
}

function analyzeArray(array) {
  if (
    Array.isArray(array) &&
    array.length > 0 &&
    array.every((item) => typeof item === "number")
  ) {
    return {
      average:
        array.reduce((total, current) => {
          return total + current;
        }, 0) / array.length,
      min: array.reduce((min, c) => (c < min ? c : min), array[0]),
      max: array.reduce((max, c) => (c > max ? c : max), array[0]),
      length: array.length,
    };
  } else {
    throw new Error("Not an array filled with numbers");
  }
}

export { capitalize, reverseString, Calculator, caesarCipher, analyzeArray };
