import { capitalize, reverseString, Calculator } from "./js";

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
  expect(() => calc.add("a", "b")).toThrow(Error);
});

test("calculator subtract 1 - 4 = -3", () => {
  expect(calc.subtract(1, 4)).toBe(-3);
});
test("calculator subtract 1 - 0.5 = 0.5", () => {
  expect(calc.subtract(1, 0.5)).toBeCloseTo(0.5);
});
test("calculator subtract strings", () => {
  expect(() => calc.subtract("a", "b")).toThrow(Error);
});

test("calculator divide 1 / 4 = 0.25", () => {
  expect(calc.divide(1, 4)).toBeCloseTo(0.25);
});
test("calculator divide 1 / 0.5 = 2", () => {
  expect(calc.divide(1, 0.5)).toBeCloseTo(2);
});
test("calculator divide strings", () => {
  expect(() => calc.divide("a", "b")).toThrow(Error);
});

test("calculator multiply 1 * 4 = 4", () => {
  expect(calc.multiply(1, 4)).toBe(4);
});
test("calculator multiply 1 * 0.5 = 0.5", () => {
  expect(calc.multiply(1, 0.5)).toBeCloseTo(0.5);
});
test("calculator multiply strings", () => {
  expect(() => calc.multiply("a", "b")).toThrow(Error);
});
