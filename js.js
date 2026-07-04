function capitalize(str) {
  if (str && typeof str === "string") {
    return str[0].toUpperCase() + str.slice(1);
  } else {
    return str;
  }
}

export { capitalize };
