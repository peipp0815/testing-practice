import { capitalize, reverseString } from "./js";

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
