const { max, min } = require("../katas/max-and-min");
// const max = maxAndMin.max;
// const min = maxAndMin.min;

describe("MaxAndMin", () => {
  test("If empty array return zero", () => {
    // Arrange
    let input = [];
    let expectedOutput = 0;

    // Act
    let actualOutput1 = max(input);
    let actualOutput2 = min(input);

    // Assert
    expect(actualOutput1).toBe(expectedOutput);
    expect(actualOutput2).toBe(expectedOutput);
  });

  test("Return max & min number in an array using Max & Min method", () => {
    // Arrange
    let input = [1, 3, 6, 10];
    let expectedOutputMax = 10;
    let expectedOutputMin = 1;

    // Act
    let actualOutput1 = max(input);
    let actualOutput2 = min(input);

    // Assert
    expect(actualOutput1).toBe(expectedOutputMax);
    expect(actualOutput2).toBe(expectedOutputMin);
  });
});
