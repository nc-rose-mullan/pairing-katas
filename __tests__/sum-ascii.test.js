// The function sumAscii should take an array of names and calculate each name's score based on the total of each character's lowercase ASCII value. It should return the name with the highest score. E.g. The name 'John' would get the score 431 because 'j' has the ASCII code 106, 'o' has the ASCII code 111, 'h' has the ASCII code 104 and 'n' has the ASCII code 110.

const sumAscii = require("../katas/sum-ascii");

describe("sumAscii", () => {
  test("calculate the score of one name in an array", () => {
    // Arrange
    let input = ["John"];
    let input2 = ["Mark"];
    let expectedOutput = [431];
    let expectedOutput2 = [427];

    // Act
    let actualOutput = sumAscii(input);
    let actualOutput2 = sumAscii(input2);

    // Assert
    expect(actualOutput).toEqual(expectedOutput);
    expect(actualOutput2).toEqual(expectedOutput2);
  });

  test("calculate the score of multiple names in an array", () => {
    // Arrange
    let input = ["John", "john"];
    let expectedOutput = [431, 431];

    // Act
    let actualOutput = sumAscii(input);

    // Assert
    expect(actualOutput).toEqual(expectedOutput);
  });
});
