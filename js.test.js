import { capitalize } from "./js";

test("capitalizes first letter of 'fan'", () => {
  expect(capitalize("fan")).toMatch("Fan");
});
test("capitalize empty string", () => {
  expect(capitalize("")).toMatch("");
});
test("capitalize deals with non string values", () => {
  expect(capitalize(3)).toBe(3);
});
