const checkUsernames = require('../katas/check-usernames');

//check single username is at least 5 characters long
//check single username is no longer than 20 characters
//check single username only contains lowercase letters, numbers and underscores
//check array of usernames
//check an empty array returns false

describe ("checkUsernames", () => {
    test ("check single username is at least 5 characters long", () => {
        //Arrange
        let input = ["northcoders_2023"];
        let expectedOutput = true;

        //Act
        let actualOutput = checkUsernames(input);

        //Assert
        expect(actualOutput).toBe(expectedOutput);

        //Arrange
        input = ["nor"];
        expectedOutput = false;

        //Act
        actualOutput = checkUsernames(input);

        //Assert
        expect(actualOutput).toBe(expectedOutput);
    })
    test ("check single username is no more than 20 characters long", () => {
        //Arrange
        let input = ["northcoders_2023343434344"];
        let expectedOutput = false;

        //Act
        let actualOutput = checkUsernames(input);

        //Assert
        expect(actualOutput).toBe(expectedOutput);

        //Arrange
        input = ["northcoders_2023"];
        expectedOutput = true;

        //Act
        actualOutput = checkUsernames(input);

        //Assert
        expect(actualOutput).toBe(expectedOutput);

    })
    test ("check single username only uses lowercase", () => {
        //Arrange
        let input = ["norTHcoders"];
        let expectedOutput = false;

        //Act
        let actualOutput = checkUsernames(input);

        //Assert
        expect(actualOutput).toBe(expectedOutput);

        //Arrange
        input = ["northcoders"];
        expectedOutput = true;

        //Act
        actualOutput = checkUsernames(input);

        //Assert
        expect(actualOutput).toBe(expectedOutput);

    })
    test ("check single username only uses lowercase letters, numbers and underscore", () => {
        //Arrange
        let input = ["northcoders!"];
        let expectedOutput = false;

        //Act
        let actualOutput = checkUsernames(input);

        //Assert
        expect(actualOutput).toBe(expectedOutput);

        //Arrange
        input = ["northcoders_2023"];
        expectedOutput = true;

        //Act
        actualOutput = checkUsernames(input);

        //Assert
        expect(actualOutput).toBe(expectedOutput);

})
test ("check single username only uses lowercase", () => {
    //Arrange
    let input = ["norTHcoders"];
    let expectedOutput = false;

    //Act
    let actualOutput = checkUsernames(input);

    //Assert
    expect(actualOutput).toBe(expectedOutput);

    //Arrange
    input = ["northcoders"];
    expectedOutput = true;

    //Act
    actualOutput = checkUsernames(input);

    //Assert
    expect(actualOutput).toBe(expectedOutput);

})
test ("check single username only uses lowercase letters, numbers and underscore", () => {
    //Arrange
    let input = ["northcoders23", "northcoders23", "northcoders_2023"];
    let expectedOutput = true;

    //Act
    let actualOutput = checkUsernames(input);

    //Assert
    expect(actualOutput).toBe(expectedOutput);
/*
    //Arrange
    input = ["northcoders_2023"];
    expectedOutput = true;

    //Act
    actualOutput = checkUsernames(input);

    //Assert
    expect(actualOutput).toBe(expectedOutput);
    */
})
})