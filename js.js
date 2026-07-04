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

export { capitalize, reverseString };
