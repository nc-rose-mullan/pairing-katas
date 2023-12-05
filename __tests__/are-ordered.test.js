const areOrdered = require("../katas/are-ordered.js");

describe("areOrdered", () => {
  test("check if an array of two numnbers are in ascending order", () => {
    // Arrange
    let input = [2, 1];
    let expectedOutput = false;

    // Act
    let actualOutput = areOrdered(input);

    // Assert
    expect(actualOutput).toBe(expectedOutput);

    // Arrange
    input = [1, 2];
    expectedOutput = true;

    // Act
    actualOutput = areOrdered(input);

    // Assert
    expect(actualOutput).toBe(expectedOutput);
  });
  test("check if an array of more than two numbers are in ascending order", () => {
    // Arrange
    let input = [1, 2, 3];
    let expectedOutput = true;

    // Act
    let actualOutput = areOrdered(input);

    // Assert
    expect(actualOutput).toBe(expectedOutput);

    // Arrange
    input = [1, 2, 3, 4, 5];
    expectedOutput = true;

    // Act
    actualOutput = areOrdered(input);

    // Assert
    expect(actualOutput).toBe(expectedOutput);
  });
  test("check if an array of more than two numbers are in ascending order, returns false if not in ascending order", () => {
    // Arrange
    let input = [3, 2, 1];
    let expectedOutput = false;

    // Act
    let actualOutput = areOrdered(input);

    // Assert
    expect(actualOutput).toBe(expectedOutput);

    // Arrange
    input = [5, 4, 3, 2, 1];
    expectedOutput = false;

    // Act
    actualOutput = areOrdered(input);

    // Assert
    expect(actualOutput).toBe(expectedOutput);
  });
  test("check if an array of more than two numbers are in ascending order, returns false if numbers are random", () => {
    // Arrange
    let input = [4, 6, 2, 1, 9];
    let expectedOutput = false;

    // Act
    let actualOutput = areOrdered(input);

    // Assert
    expect(actualOutput).toBe(expectedOutput);
  });
});
