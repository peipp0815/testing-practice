import {
  capitalize,
  reverseString,
  Calculator,
  caesarCipher,
  analyzeArray,
} from "./js";

test("capitalizes first letter of 'fan'", () => {
  expect(capitalize("fan")).toMatch("Fan");
});
test("capitalize empty string", () => {
  expect(capitalize("")).toMatch("");
});
test("capitalize deals with non string values", () => {
  expect(capitalize(3)).toBe(3);
});

test("reverseString reverses 'umbrella'", () => {
  expect(reverseString("umbrella")).toBe("allerbmu");
});
test("reverseString empty string", () => {
  expect(reverseString("")).toBe("");
});
test("reverseString number", () => {
  expect(reverseString(3)).toBe(3);
});

calc = new Calculator();
test("calculator add 1 + 4 = 5", () => {
  expect(calc.add(1, 4)).toBe(5);
});
test("calculator add 1 + 0.5 = 1.5", () => {
  expect(calc.add(1, 0.5)).toBeCloseTo(1.5);
});
test("calculator add strings", () => {
  expect(() => calc.add("a", "b")).toThrow("Not a number");
});

test("calculator subtract 1 - 4 = -3", () => {
  expect(calc.subtract(1, 4)).toBe(-3);
});
test("calculator subtract 1 - 0.5 = 0.5", () => {
  expect(calc.subtract(1, 0.5)).toBeCloseTo(0.5);
});
test("calculator subtract strings", () => {
  expect(() => calc.subtract("a", "b")).toThrow("Not a number");
});

test("calculator divide 1 / 4 = 0.25", () => {
  expect(calc.divide(1, 4)).toBeCloseTo(0.25);
});
test("calculator divide 1 / 0.5 = 2", () => {
  expect(calc.divide(1, 0.5)).toBeCloseTo(2);
});
test("calculator divide strings", () => {
  expect(() => calc.divide("a", "b")).toThrow("Not a number");
});

test("calculator multiply 1 * 4 = 4", () => {
  expect(calc.multiply(1, 4)).toBe(4);
});
test("calculator multiply 1 * 0.5 = 0.5", () => {
  expect(calc.multiply(1, 0.5)).toBeCloseTo(0.5);
});
test("calculator multiply strings", () => {
  expect(() => calc.multiply("a", "b")).toThrow("Not a number");
});

test("caesarCipher('abc', 1) returns 'bcd'", () => {
  expect(caesarCipher("abc", 1)).toBe("bcd");
});
test("caesarCipher('xyz', 3) returns 'abc'", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
});
test("caesarCipher('Hello, World!', 3) returns 'Khoor, Zruog!'", () => {
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
test("caesarCipher(8, 3) throws error", () => {
  expect(() => caesarCipher(8, 3)).toThrow("Not valid input");
});
test("caesarCipher(false, true) throws error", () => {
  expect(() => caesarCipher(false, true)).toThrow("Not valid input");
});

const obj1 = {
  average: 4,
  min: 1,
  max: 8,
  length: 6,
};
test("analyzeArray([1,8,3,4,2,6]) returns obj1", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toMatchObject(obj1);
});
test("analyzeArray([]) throws error", () => {
  expect(() => analyzeArray([])).toThrow("Not an array filled with numbers");
});
test("analyzeArray(6) throws error", () => {
  expect(() => analyzeArray(6)).toThrow("Not an array filled with numbers");
});
test("analyzeArray(true) throws error", () => {
  expect(() => analyzeArray(true)).toThrow("Not an array filled with numbers");
});
const obj2 = {
  average: 2.5,
  min: 1,
  max: 4,
  length: 4,
};
test("analyzeArray([1,2,3,4]) returns obj2", () => {
  expect(analyzeArray([1, 2, 3, 4])).toMatchObject(obj2);
});
test("analyzeArray(['a']) throws error", () => {
  expect(() => analyzeArray(["a"])).toThrow("Not an array filled with numbers");
});
