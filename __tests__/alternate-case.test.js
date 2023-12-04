const alternateCase = require("../katas/alternate-case");

describe("alternateCase", () => {
  test("should return a single word string with alternate case", () => {
    // Arrange
    let input = "hello";
    let expectedOutput = "HeLlO";

    // Act
    let actualOutput = alternateCase(input);

    // Assert
    expect(actualOutput).toBe(expectedOutput);
  });

  test("should return more than one word string with alternate case", () => {
    // Arrange
    let input = "hello world";
    let expectedOutput = "HeLlO wOrLd";

    // Act
    let actualOutput = alternateCase(input);

    // Assert
    expect(actualOutput).toBe(expectedOutput);
  });
});
