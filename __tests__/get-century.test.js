const getCentury = require("../katas/get-century")

describe('getCentury', () => {
    test('take input of 1999 and return 20th', () => {
        //Arrange 
        const input = 1932;
        const expectedOutput = "20th";

        //Act
        const actualOutput = getCentury(input);

        //Assert
        expect(actualOutput).toBe(expectedOutput);
    })
    test('if century ends with th output of number plus th' , () => {
        //Arrange
        const input = 2323;
        const expectedOutput = "24th";

        //Act
        const actualOutput = getCentury(input);

        //Assert
        expect(actualOutput).toBe(expectedOutput);
    })
    test('if century ends in 1 output of number plus st' , () => {
        //Arrange
        const input = 2023;
        const expectedOutput = "21st";

        //Act
        const actualOutput = getCentury(input)

        //Assert
        expect(actualOutput).toBe(expectedOutput);
    }) 
    test('if century ends in 2 output of number plus nd' , () => {
        //Arrange
        const input = 2168;
        const expectedOutput = "22nd";

        //Act
        const actualOutput = getCentury(input)

        //Assert
        expect(actualOutput).toBe(expectedOutput);
    })
    test('if century ends in 3 output of number plus rd' , () => {
        //Arrange
        const input = 2273;
        const expectedOutput = "23rd";

        //Act
        const actualOutput = getCentury(input)

        //Assert
        expect(actualOutput).toBe(expectedOutput);
    })
    test('if century ends in 3 output of number plus rd' , () => {
        //Arrange
        const input = 9999;
        const expectedOutput = "100th";

        //Act
        const actualOutput = getCentury(input)

        //Assert
        expect(actualOutput).toBe(expectedOutput);
    })
})