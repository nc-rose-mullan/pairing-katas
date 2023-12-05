const sumArgs = require("../katas/sum-args");

describe ("sumArgs" , () => {
    test ("return argument if passed a single argument" , () => {
        //Arrange
        const input = 1;
        const expectedOutput = 1;

        //Act
        const actualOutput = sumArgs(input);

        //Assert
        expect(actualOutput).toBe(expectedOutput);
    })
    test("return 0 when passed no argument" , () => {
        //Arrange
        const expectedOutput = 0;

        //Act
        const actualOutput = sumArgs();

        //Assert
        expect(actualOutput).toBe(expectedOutput);
    })
    test("accept any number of arguments and add them together" , () => {
        //Arrange
        const expectedOutput = 15;

        //Act 
        const actualOutput = sumArgs(1,2,3,4,5);

        //Assert
        expect(actualOutput).toBe(expectedOutput);
    }) 
})